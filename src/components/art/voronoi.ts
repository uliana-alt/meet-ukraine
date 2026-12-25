/** A Voronoi diagram: every point of the map belongs to the nearest site. */
type Point = [number, number];

export const size = { width: 400, height: 520 };

const sites: Point[] = [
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

/** A walk through the city, as straight lines. */
const walk: Point[] = [
  [20, 390],
  [120, 385],
  [240, 375],
  [225, 260],
  [235, 155],
  [385, 115],
];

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

export const walkPath = path(walk);

/** When the walk enters and leaves each cell, from 0 to 1. */
function visits(): Map<Point, [number, number]> {
  const lengths = walk.slice(1).map((p, i) => Math.sqrt(near(p, walk[i] ?? p)));
  const total = lengths.reduce((sum, n) => sum + n, 0);
  const result = new Map<Point, [number, number]>();
  let before = 0;
  lengths.forEach((length, i) => {
    const [a, b] = [walk[i], walk[i + 1]];
    if (!a || !b) return;
    for (let step = 0; step <= 100; step += 1) {
      const t = step / 100;
      const at: Point = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      const p = (before + length * t) / total;
      const nearest = sites.reduce((best, site) =>
        near(at, site) < near(at, best) ? site : best,
      );
      result.set(nearest, [result.get(nearest)?.[0] ?? p, p]);
    }
    before += length;
  });
  return result;
}

const visited = visits();

export const cells = sites.map((site) => {
  const frame: Point[] = [
    [0, 0],
    [size.width, 0],
    [size.width, size.height],
    [0, size.height],
  ];
  const shape = sites
    .filter((other) => other !== site)
    .reduce((rest, other) => clip(rest, site, other), frame);
  return { site, d: `${path(shape)}Z`, visit: visited.get(site) };
});
