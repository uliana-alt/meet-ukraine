/**
 * A sunflower drawn from a photo in the public domain, with every petal where it
 * is on the photo: https://commons.wikimedia.org/wiki/File:Sunflower_head_2015_G2.jpg
 * by George Chernilevsky.
 */
const middle = { x: 395, y: 368 };
const disc = { rx: 184, ry: 160 };

/** The tips of the petals, clockwise from the top. */
const tips: [x: number, y: number][] = [
  [310, 2],
  [455, 62],
  [530, 40],
  [612, 62],
  [664, 165],
  [690, 215],
  [752, 318],
  [775, 383],
  [800, 432],
  [757, 505],
  [712, 618],
  [664, 662],
  [572, 674],
  [512, 698],
  [455, 734],
  [322, 740],
  [225, 745],
  [163, 740],
  [112, 674],
  [90, 634],
  [24, 552],
  [18, 486],
  [3, 388],
  [46, 258],
  [44, 158],
  [182, 70],
  [250, 66],
];

const n = (value: number) => value.toFixed(1);

/** One petal from the disc to its tip: its two halves and the fold between them. */
function petal([x, y]: [number, number], index: number) {
  const angle = Math.atan2(y - middle.y, x - middle.x);
  const baseX = middle.x + Math.cos(angle) * disc.rx * 0.8;
  const baseY = middle.y + Math.sin(angle) * disc.ry * 0.8;
  const [dx, dy] = [x - baseX, y - baseY];
  const length = Math.hypot(dx, dy);
  // Across the petal; every petal is a little wider or narrower than the next
  const half = 33 + ((index * 7) % 5) * 2.5;
  const [ax, ay] = [(-dy / length) * half, (dx / length) * half];
  const lean = (((index * 5) % 7) - 3) * 0.12;
  const point = (along: number, across: number) =>
    `${n(baseX + dx * along + ax * across)} ${n(baseY + dy * along + ay * across)}`;
  const start = point(0, 0);
  const tip = `${n(x)} ${n(y)}`;
  const side = (s: number) =>
    `C${point(0.12, s * 1.05)} ${point(0.62, s * 1.5 + lean)} ${tip}`;
  const fold = `C${point(0.3, lean)} ${point(0.7, lean * 1.5)} ${tip}`;
  const back = `C${point(0.7, lean * 1.5)} ${point(0.3, lean)} ${start}`;
  return {
    whole: `M${start}${side(-1)}${`C${point(0.62, 1.5 + lean)} ${point(0.12, 1.05)} ${start}`}Z`,
    shade: `M${start}${side(1)}${back}Z`,
    fold: `M${start}${fold}`,
  };
}

const petals = tips.map(petal);
/** Every second petal lies behind its neighbours. */
export const backPetals = petals.filter((_, i) => i % 2 === 1);
export const frontPetals = petals.filter((_, i) => i % 2 === 0);

export const heart = { cx: middle.x, cy: middle.y, ...disc };

/** Seeds, each turned by the golden angle, as in a real flower. */
export const seeds = Array.from({ length: 300 }, (_, i) => {
  const turn = i * 2.39996;
  const far = Math.sqrt((i + 0.5) / 300);
  return {
    x: n(middle.x + Math.cos(turn) * far * (disc.rx - 9)),
    y: n(middle.y + Math.sin(turn) * far * (disc.ry - 9)),
    r: n(4.2 + far * 2.2),
    ring: far < 0.36 ? 'young' : far < 0.68 ? 'ripe' : 'outer',
  };
});

/** Crumbs of soil around the roots. */
export const crumbs = Array.from({ length: 44 }, (_, i) => {
  const turn = i * 2.39996;
  const far = Math.sqrt((i + 3) / 48);
  return {
    x: n(404 + Math.cos(turn) * far * 330),
    y: n(1206 + Math.sin(turn) * far * 84),
    r: 4 + ((i * 7) % 6),
  };
});
