/**
 * Petrykivka painting, built the way the painters build it: from single brush strokes.
 * Each stroke is narrow where the brush lands and full where it is pressed.
 */
interface Stroke {
  d: string;
  fill: string;
}

const red = ['#8f1420', '#d3222c', '#f4622c', '#ffc23d'];
const gold = ['#b8480f', '#f08a1c', '#ffc23d', '#fff0b0'];
const sky = ['#1a4f9c', '#4f9be0', '#a9d8f5', '#ffffff'];
const green = ['#2f7d3b', '#6db33f', '#b9d95a'];

const strokes: Stroke[] = [];
const n = (value: number) => Math.round(value * 10) / 10;

/** A stroke from a point, in a direction (in degrees, 0 is up), bent to one side. */
function stroke(
  x: number,
  y: number,
  angle: number,
  length: number,
  width: number,
  fill: string,
  bend = 0,
) {
  const a = (angle * Math.PI) / 180;
  const at = (side: number, along: number) =>
    `${n(x + side * Math.cos(a) + along * Math.sin(a))} ${n(y + side * Math.sin(a) - along * Math.cos(a))}`;
  const l = length;
  const w = width / 2;
  strokes.push({
    fill,
    d: `M${at(0, 0)}C${at(bend * 0.2 + w * 0.5, l * 0.35)} ${at(bend + w * 1.5, l * 0.72)} ${at(bend + w * 0.5, l * 0.97)}C${at(bend, l * 1.04)} ${at(bend - w, l)} ${at(bend - w * 1.1, l * 0.82)}C${at(bend * 0.8 - w, l * 0.6)} ${at(bend * 0.1 - w * 0.4, l * 0.3)} ${at(0, 0)}Z`,
  });
}

function dot(x: number, y: number, r: number, fill: string) {
  strokes.push({
    fill,
    d: `M${n(x - r)} ${n(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`,
  });
}

/** A large flower: rings of petals, each petal a fan of strokes. */
function flower(x: number, y: number, r: number, paint: string[], petals = 12) {
  const [dark, main, light, pale] = paint;
  const step = 360 / petals;
  for (let i = 0; i < petals; i++) {
    const a = i * step;
    for (const side of [-1, 1]) {
      stroke(x, y, a + side * step * 0.36, r * 0.93, r * 0.17, dark);
      stroke(x, y, a + side * step * 0.2, r * 0.98, r * 0.15, main);
    }
    stroke(x, y, a, r, r * 0.13, light);
    stroke(x, y, a, r * 0.8, r * 0.05, pale);
  }
  for (let i = 0; i < petals; i++) {
    const a = (i + 0.5) * step;
    stroke(x, y, a, r * 0.62, r * 0.17, dark);
    stroke(x, y, a, r * 0.58, r * 0.11, main);
    stroke(x, y, a, r * 0.52, r * 0.05, pale);
  }
  dot(x, y, n(r * 0.25), green[0]);
  dot(x, y, n(r * 0.17), light);
  for (let i = 0; i < petals; i++) {
    const a = (i * step * Math.PI) / 180;
    dot(
      x + Math.sin(a) * r * 0.3,
      y - Math.cos(a) * r * 0.3,
      n(r * 0.035),
      pale,
    );
  }
  dot(x, y, n(r * 0.07), dark);
}

/** A feathery leaf along a curved stem. */
function leaf(x: number, y: number, angle: number, length: number, curve = 30) {
  // The lighter half is on the outside, so that the two sides mirror each other
  const lit = curve < 0 ? -1 : 1;
  const parts = 9;
  let [px, py] = [x, y];
  for (let i = 0; i < parts; i++) {
    const t = i / (parts - 1);
    const a = angle + curve * t;
    const size = length * (0.16 + 0.3 * Math.sin(Math.PI * (0.18 + t * 0.72)));
    stroke(
      px,
      py,
      a - lit * 48,
      size,
      size * 0.26,
      green[0],
      -lit * size * 0.12,
    );
    stroke(
      px,
      py,
      a + lit * 48,
      size,
      size * 0.26,
      green[1],
      lit * size * 0.12,
    );
    stroke(
      px,
      py,
      a + lit * 42,
      size * 0.7,
      size * 0.1,
      green[2],
      lit * size * 0.08,
    );
    const rad = (a * Math.PI) / 180;
    px += (Math.sin(rad) * length * 0.8) / parts;
    py -= (Math.cos(rad) * length * 0.8) / parts;
  }
  stroke(px, py, angle + curve, length * 0.22, length * 0.07, green[2]);
}

/** Guelder rose: a bunch of red berries, each with its light. */
function berries(x: number, y: number, r: number) {
  const rows = [3, 4, 3, 2, 1];
  rows.forEach((count, row) => {
    for (let i = 0; i < count; i++) {
      const bx = x + (i - (count - 1) / 2) * r * 1.95;
      const by = y + row * r * 1.7;
      dot(bx, by, r, red[0]);
      dot(bx - r * 0.1, by - r * 0.1, n(r * 0.8), red[1]);
      stroke(
        bx - r * 0.55,
        by + r * 0.1,
        25,
        r * 0.8,
        r * 0.3,
        red[2],
        -r * 0.1,
      );
      dot(bx + r * 0.3, by + r * 0.4, n(r * 0.14), red[3]);
    }
  });
}

/** A half-open bud on a stem. */
function bud(x: number, y: number, angle: number, r: number, paint: string[]) {
  for (const side of [-1, 1]) {
    stroke(
      x,
      y,
      angle + side * 38,
      r * 0.85,
      r * 0.32,
      paint[0],
      side * -r * 0.1,
    );
    stroke(x, y, angle + side * 20, r * 0.97, r * 0.28, paint[1]);
    stroke(
      x,
      y,
      angle + side * 75,
      r * 0.6,
      r * 0.16,
      green[1],
      side * -r * 0.1,
    );
  }
  stroke(x, y, angle, r * 1.05, r * 0.24, paint[2]);
  stroke(x, y, angle, r * 0.75, r * 0.1, paint[3]);
}

/** A thin twig of small strokes that fills the space between flowers. */
function twig(
  x: number,
  y: number,
  angle: number,
  length: number,
  paint: string,
) {
  const parts = 7;
  for (let i = 0; i < parts; i++) {
    const rad = (angle * Math.PI) / 180;
    const px = x + (Math.sin(rad) * length * i) / parts;
    const py = y - (Math.cos(rad) * length * i) / parts;
    const size = length * (0.26 - i * 0.022);
    stroke(px, py, angle + (i % 2 ? 38 : -38), size, size * 0.24, paint);
  }
  stroke(x, y, angle, length * 1.1, length * 0.035, green[1]);
  dot(
    x + Math.sin((angle * Math.PI) / 180) * length * 1.1,
    y - Math.cos((angle * Math.PI) / 180) * length * 1.1,
    n(length * 0.05),
    gold[2],
  );
}

// One bouquet, the same on both sides of the middle, as on a painted chest.
// What lies behind is painted first.
for (const s of [-1, 1]) {
  const at = (dx: number) => 500 + s * dx;
  twig(at(70), 130, s * 22, 100, gold[2]);
  twig(at(250), 130, s * 14, 92, sky[2]);
  twig(at(390), 200, s * 58, 84, gold[2]);
  leaf(at(90), 150, s * 48, 150, s * 34);
  leaf(at(60), 300, s * 118, 150, s * -30);
  leaf(at(300), 170, s * 40, 120, s * 40);
  leaf(at(310), 280, s * 112, 170, s * -36);
  bud(at(168), 82, s * 20, 58, gold);
  bud(at(425), 240, s * 82, 62, sky);
  berries(at(165), 318, 13);
  flower(at(250), 215, 92, gold, 11);
  flower(at(372), 150, 46, sky, 9);
}
bud(500, 72, 0, 62, sky);
leaf(500, 350, 150, 110, 24);
leaf(500, 350, -150, 110, -24);
flower(500, 215, 132, red, 14);

export const petrykivka = strokes;
