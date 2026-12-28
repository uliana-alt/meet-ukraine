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

/** The outline of each site's cell. */
export const cellPaths = (all: Point[]) =>
  all.map((site) => {
    const frame: Point[] = [
      [0, 0],
      [size.width, 0],
      [size.width, size.height],
      [0, size.height],
    ];
    const shape = all
      .filter((other) => other !== site)
      .reduce((rest, other) => clip(rest, site, other), frame);
    return `${path(shape)}Z`;
  });
