/** A Voronoi diagram: every point of the map belongs to the nearest site. */
export type Point = [number, number];

export const size = { width: 400, height: 520 };

export const sites: Point[] = [
  [70, 60],
  [205, 95],
  [335, 50],
  [120, 190],
  [285, 205],
  [55, 310],
  [190, 320],
  [345, 330],
  [105, 445],
  [255, 455],
  [370, 480],
];

/** Where the reader stands at first. */
export const start: Point = [240, 390];

const near = ([ax, ay]: Point, [bx, by]: Point) =>
  (ax - bx) ** 2 + (ay - by) ** 2;

/** Cuts away the part of a shape that is nearer to `other` than to `site`. */
function clip(shape: Point[], site: Point, other: Point): Point[] {
  const side = (p: Point) => near(p, other) - near(p, site);
  return shape.flatMap((a, i) => {
    const b = shape[(i + 1) % shape.length] ?? a;
    const [da, db] = [side(a), side(b)];
    const kept: Point[] = da >= 0 ? [a] : [];
    if (da >= 0 !== db >= 0) {
      const t = da / (da - db);
      kept.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
    return kept;
  });
}

const path = (points: Point[]) =>
  `M${points.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L')}`;

/** The number of the site nearest to a point. */
export const nearestTo = (at: Point, all: Point[]) =>
  all.reduce(
    (best, site, i) =>
      near(at, site) < near(at, all[best] ?? site) ? i : best,
    0,
  );

/** The corners of each site's cell. */
const cells = (all: Point[], { width, height }: typeof size) =>
  all.map((site) =>
    all
      .filter((other) => other !== site)
      .reduce<Point[]>(
        (rest, other) => clip(rest, site, other),
        [
          [0, 0],
          [width, 0],
          [width, height],
          [0, height],
        ],
      ),
  );

/** The outline of each site's cell. */
export const cellPaths = (all: Point[], area = size) =>
  cells(all, area).map((shape) => `${path(shape)}Z`);

/* An island for a game: scattered points, a zone for each, a kind of land for each zone. */
export const islandSize = { width: 480, height: 340 };
export const lands = ['sea', 'sand', 'field', 'forest', 'mountain'] as const;

export function island(seed: number) {
  const { width, height } = islandSize;
  let state = seed * 7919;
  const random = () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
  let points = Array.from({ length: 170 }, (): Point => [
    random() * width,
    random() * height,
  ]);
  // Moving each point to the middle of its zone makes the zones more even
  for (let i = 0; i < 2; i++) {
    points = cells(points, islandSize).map((shape): Point => [
      shape.reduce((sum, [x]) => sum + x, 0) / shape.length,
      shape.reduce((sum, [, y]) => sum + y, 0) / shape.length,
    ]);
  }
  const waves = Array.from({ length: 5 }, (_, i) => ({
    x: (random() - 0.5) * (i + 2) * 0.022,
    y: (random() - 0.5) * (i + 2) * 0.022,
    shift: random() * 6.28,
  }));
  const outlines = cellPaths(points, islandSize);
  return points.map((at, i) => {
    const [x, y] = at;
    const middle = Math.hypot(
      (x / width - 0.5) * 2.1,
      (y / height - 0.5) * 2.1,
    );
    const rough = waves.reduce(
      (sum, wave) => sum + Math.sin(x * wave.x + y * wave.y + wave.shift),
      0,
    );
    const level = 0.8 - middle + rough * 0.09;
    const land =
      lands[[0, 0.12, 0.34, 0.62].filter((step) => level > step).length] ??
      'sea';
    return { at, d: outlines[i] ?? '', land };
  });
}

/* A room for a robot, which drives along the borders between the zones. */
export const roomSize = { width: 480, height: 300 };

export function room() {
  const things: Point[] = [
    [70, 55],
    [185, 70],
    [310, 45],
    [420, 85],
    [95, 165],
    [230, 170],
    [350, 165],
    [60, 255],
    [175, 262],
    [300, 262],
    [425, 235],
  ];
  const { width, height } = roomSize;
  const key = (p: Point) => p.map((n) => n.toFixed(1)).join(' ');
  const corners = new Map<string, { at: Point; next: Set<string> }>();
  const lines = new Set<string>();
  const isWall = ([ax, ay]: Point, [bx, by]: Point) =>
    [0, width].some((x) => Math.abs(ax - x) + Math.abs(bx - x) < 0.01) ||
    [0, height].some((y) => Math.abs(ay - y) + Math.abs(by - y) < 0.01);
  for (const shape of cells(things, roomSize)) {
    shape.forEach((a, i) => {
      const b = shape[(i + 1) % shape.length] ?? a;
      const [from, to] = [key(a), key(b)];
      if (from === to || isWall(a, b)) return;
      for (const [at, name, other] of [
        [a, from, to],
        [b, to, from],
      ] as const) {
        const corner = corners.get(name) ?? { at, next: new Set() };
        corner.next.add(other);
        corners.set(name, corner);
      }
      lines.add([from, to].sort().join('L'));
    });
  }
  const door = (x: number) =>
    [...corners.entries()]
      .filter(([, { at }]) => Math.abs(at[0] - x) < 0.01)
      .sort(
        ([, a], [, b]) =>
          Math.abs(a.at[1] - height / 2) - Math.abs(b.at[1] - height / 2),
      )[0]?.[0] ?? '';
  // The shortest way along the borders from one door to the other (Dijkstra)
  const [start, end] = [door(0), door(width)];
  const found = new Map([[start, { far: 0, way: [start] }]]);
  const open = new Set([start]);
  while (open.size) {
    const here = [...open].reduce((a, b) =>
      (found.get(b)?.far ?? 0) < (found.get(a)?.far ?? 0) ? b : a,
    );
    open.delete(here);
    const from = found.get(here);
    const corner = corners.get(here);
    if (!from || !corner) break;
    for (const name of corner.next) {
      const to = corners.get(name);
      if (!to) continue;
      const far = from.far + Math.sqrt(near(corner.at, to.at));
      if (far >= (found.get(name)?.far ?? Infinity)) continue;
      found.set(name, { far, way: [...from.way, name] });
      open.add(name);
    }
  }
  const way = found.get(end)?.way;
  if (!way) throw new Error('The robot cannot cross the room');
  return {
    things,
    borders: [...lines].map((line) => `M${line}`).join(''),
    route: `M${way.join('L')}`,
  };
}
