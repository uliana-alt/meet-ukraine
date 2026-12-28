/**
 * A Petrykivka branch, built the way the painters build it: from single brush strokes.
 * Each stroke is narrow where the brush lands and full where it is pressed, and the
 * colour changes from one stroke to the next, as when a brush carries two paints.
 */
interface Stroke {
  d: string;
  fill: string;
}
type Point = [x: number, y: number];
type Curve = [Point, Point, Point, Point];

const crimson = '#a3182b';
const vermilion = '#e8432e';
const coral = '#ff9468';
const cream = '#fff1d8';
const amber = '#e58a1f';
const honey = '#ffc65a';
const leafDeep = '#2f8f83';
const leafPale = '#bfe3cf';

const strokes: Stroke[] = [];
const n = (value: number) => Math.round(value * 10) / 10;
const rad = (degrees: number) => (degrees * Math.PI) / 180;

/** The colour part of the way from one paint to another. */
function mix(from: string, to: string, part: number) {
  const channel = (hex: string, i: number) => parseInt(hex.slice(i, i + 2), 16);
  return `#${[1, 3, 5]
    .map((i) =>
      Math.round(channel(from, i) + (channel(to, i) - channel(from, i)) * part)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
}

/** A stroke from a point, in a direction (in degrees, 0 is up), bent to one side. */
function stroke(
  [x, y]: Point,
  angle: number,
  length: number,
  width: number,
  fill: string,
  bend = 0,
) {
  const a = rad(angle);
  const at = (side: number, along: number) =>
    `${n(x + side * Math.cos(a) + along * Math.sin(a))} ${n(y + side * Math.sin(a) - along * Math.cos(a))}`;
  const w = width / 2;
  strokes.push({
    fill,
    d: `M${at(0, 0)}C${at(bend + w * 0.4, length * 0.3)} ${at(bend + w * 1.5, length * 0.7)} ${at(w * 0.6, length * 0.96)}C${at(w * 0.2, length * 1.03)} ${at(-w * 0.7, length * 1.02)} ${at(-w * 0.8, length * 0.9)}C${at(bend - w * 0.9, length * 0.62)} ${at(bend - w * 0.5, length * 0.28)} ${at(0, 0)}Z`,
  });
}

function dot([x, y]: Point, r: number, fill: string) {
  const size = n(r);
  strokes.push({
    fill,
    d: `M${n(x - size)} ${n(y)}a${size} ${size} 0 1 0 ${2 * size} 0a${size} ${size} 0 1 0 ${-2 * size} 0Z`,
  });
}

/** A point on a curve and the direction there. */
function along(
  [p, q, r, s]: Curve,
  t: number,
): { point: Point; angle: number } {
  const u = 1 - t;
  const value = (i: 0 | 1) =>
    u ** 3 * p[i] + 3 * u * u * t * q[i] + 3 * u * t * t * r[i] + t ** 3 * s[i];
  const slope = (i: 0 | 1) =>
    u * u * (q[i] - p[i]) + 2 * u * t * (r[i] - q[i]) + t * t * (s[i] - r[i]);
  return {
    point: [value(0), value(1)],
    angle: (Math.atan2(slope(0), -slope(1)) * 180) / Math.PI,
  };
}

/** A stem that thins towards its end. */
function stem(curve: Curve, width: number, fill: string) {
  const parts = 18;
  const side = (sign: number) =>
    Array.from({ length: parts + 1 }, (_, i) => {
      const { point, angle } = along(curve, i / parts);
      const w = (width / 2) * (1 - (0.8 * i) / parts) * sign;
      return `${n(point[0] + w * Math.cos(rad(angle)))} ${n(point[1] + w * Math.sin(rad(angle)))}`;
    });
  strokes.push({
    fill,
    d: `M${[...side(1), ...side(-1).reverse()].join('L')}Z`,
  });
}

/** A rounded petal: a fan of strokes, dark at the edges and light in the middle. */
function petal(
  from: Point,
  angle: number,
  length: number,
  spread: number,
  edge: string,
  heart: string,
) {
  const half = 4;
  // From the edges inwards, so that the light middle lies on top
  for (let i = half; i >= 0; i--)
    for (const side of i ? [-1, 1] : [1]) {
      const out = i / half;
      stroke(
        from,
        angle + side * out * spread,
        length * (1 - 0.2 * out * out),
        length * 0.2,
        mix(heart, edge, out),
        side * out * length * 0.07,
      );
    }
}

function flower(
  [x, y]: Point,
  r: number,
  petals: number,
  turn: number,
  edge: string,
  main: string,
  heart: string,
) {
  const step = 360 / petals;
  for (let i = 0; i < petals; i++)
    petal(
      [x, y],
      turn + i * step,
      r * (1 - 0.06 * (i % 2)),
      step * 0.36,
      edge,
      main,
    );
  for (let i = 0; i < petals; i++)
    petal([x, y], turn + (i + 0.5) * step, r * 0.6, step * 0.28, edge, heart);
  dot([x, y], r * 0.17, mix(edge, '#000000', 0.35));
  for (let i = 0; i < petals * 2; i++) {
    const a = rad((i * step) / 2 + turn);
    const far = r * (i % 2 ? 0.27 : 0.21);
    dot([x + Math.sin(a) * far, y - Math.cos(a) * far], r * 0.022, honey);
  }
  dot([x, y], r * 0.07, honey);
}

/** A feathery leaf: separate strokes on both sides of a curved vein. */
function leaf(curve: Curve, size: number, dark = leafDeep, light = leafPale) {
  const parts = 13;
  stem(curve, size * 0.06, light);
  for (let i = 0; i < parts; i++) {
    const t = i / (parts - 1);
    const { point, angle } = along(curve, 0.08 + t * 0.9);
    const length = size * (0.22 + 0.5 * Math.sin(Math.PI * (0.12 + t * 0.78)));
    for (const side of [-1, 1])
      stroke(
        point,
        angle + side * (58 - t * 30),
        length,
        size * 0.105,
        mix(dark, light, side < 0 ? t * 0.45 : 0.25 + t * 0.75),
        side * -length * 0.1,
      );
  }
}

/** Buds or berries on fine stalks, scattered along a twig. */
function spray(
  curve: Curve,
  count: number,
  size: number,
  paint: string,
  light: string,
) {
  stem(curve, size * 0.35, leafPale);
  for (let i = 0; i < count; i++) {
    const t = 0.25 + (0.75 * i) / (count - 1);
    const { point, angle } = along(curve, t);
    const a = angle + (i === count - 1 ? 0 : i % 2 ? 46 : -46);
    const far = size * (3 - t);
    const end: Point = [
      point[0] + Math.sin(rad(a)) * far,
      point[1] - Math.cos(rad(a)) * far,
    ];
    stem([point, point, end, end], size * 0.24, leafPale);
    dot(end, size * (1 - 0.35 * t), paint);
    dot([end[0] - size * 0.22, end[1] - size * 0.24], size * 0.2, light);
  }
}

function bud(
  from: Point,
  angle: number,
  r: number,
  edge: string,
  main: string,
) {
  petal(from, angle, r, 26, edge, main);
  for (const side of [-1, 1])
    stroke(
      from,
      angle + side * 52,
      r * 0.55,
      r * 0.14,
      leafDeep,
      side * -r * 0.08,
    );
}

// One branch that runs across the page; everything grows from it
const middle: Curve = [
  [405, 250],
  [520, 150],
  [660, 130],
  [800, 205],
];
const end: Curve = [
  [800, 205],
  [900, 300],
  [1050, 290],
  [1140, 130],
];
const start: Curve = [
  [405, 250],
  [330, 200],
  [240, 190],
  [130, 118],
];
const on = (curve: Curve, t: number) => along(curve, t).point;

stem(start, 8, leafDeep);
stem(middle, 8, leafDeep);
stem(end, 7, leafDeep);
const high: Curve = [on(middle, 0.55), [650, 90], [720, 40], [800, 42]];
stem(high, 5, leafDeep);

leaf(
  [
    [340, 320],
    [270, 390],
    [170, 410],
    [60, 375],
  ],
  100,
);
leaf(
  [
    [320, 270],
    [230, 270],
    [140, 260],
    [40, 285],
  ],
  80,
);
leaf(
  [
    [480, 310],
    [540, 390],
    [640, 415],
    [750, 385],
  ],
  104,
);
leaf([on(middle, 0.42), [530, 120], [560, 60], [630, 22]], 78);
leaf([on(end, 0.18), [870, 340], [960, 395], [1070, 375]], 92);
leaf([on(end, 0.62), [1000, 180], [985, 120], [1000, 55]], 66);
leaf([on(end, 0.72), [1100, 230], [1140, 235], [1190, 215]], 46);

spray(
  [
    [430, 180],
    [410, 110],
    [430, 60],
    [480, 25],
  ],
  7,
  9,
  vermilion,
  cream,
);
spray(
  [
    [770, 260],
    [750, 300],
    [770, 340],
    [830, 365],
  ],
  6,
  9,
  vermilion,
  cream,
);
spray([on(start, 0.55), [270, 120], [290, 70], [340, 40]], 6, 7, honey, cream);
spray(
  [
    [840, 160],
    [870, 110],
    [900, 70],
    [895, 25],
  ],
  6,
  7,
  honey,
  cream,
);

bud(on(start, 1), -58, 66, crimson, coral);
bud(on(high, 1), 86, 52, amber, cream);
bud(on(end, 1), 28, 62, crimson, coral);

flower(on(end, 0), 94, 8, 12, amber, honey, cream);
flower(on(end, 0.48), 56, 7, 0, crimson, coral, cream);
flower(on(start, 0), 138, 9, 8, crimson, vermilion, coral);

export const petrykivka = strokes;
