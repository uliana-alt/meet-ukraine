/**
 * The skyline of the Kyiv Pechersk Lavra at sunset, simplified. The great bell
 * tower is 96.5 metres high with its cross and 28.8 metres wide at the base;
 * its drawing keeps those proportions, 1 unit to 1 metre, with y pointing down.
 */
const outline: [halfWidth: number, height: number][] = [
  [14.4, 0],
  [14.4, 22],
  [15.6, 23],
  [15.6, 25],
  [11.6, 25],
  [11.6, 42],
  [12.7, 43],
  [12.7, 45],
  [8.8, 45],
  [8.8, 60],
  [9.8, 61],
  [9.8, 63],
  [6.4, 63],
  [6.4, 74],
  [7.4, 75],
  [7.4, 77],
  [6.2, 78],
];

/** An opening with a round top, through which the sky shows. */
const arch = (x: number, foot: number, width: number, height: number) => {
  const r = width / 2;
  return `M${x - r} ${-foot}v${r - height}a${r} ${r} 0 0 1 ${width} 0V${-foot}Z`;
};

const right = outline.map(([x, y]) => `${x} ${-y}`).join('L');
const left = outline
  .toReversed()
  .map(([x, y]) => `${-x} ${-y}`)
  .join('L');

export const bellTower = [
  `M${right}`,
  'C8.6 -84 4 -87 2.3 -88V-90.5C2.6 -92 .8 -92.6 .4 -93V-94.6H1.5V-95.2H.4V-96.5',
  'H-.4V-95.2H-1.5V-94.6H-.4V-93C-.8 -92.6 -2.6 -92 -2.3 -90.5V-88C-4 -87 -8.6 -84 ',
  `${left}Z`,
  arch(0, 27, 4, 12),
  arch(-7.2, 27, 2.4, 10),
  arch(7.2, 27, 2.4, 10),
  arch(0, 47, 3.4, 10.5),
  arch(-5.6, 47, 2, 9),
  arch(5.6, 47, 2, 9),
  arch(0, 64.5, 4.2, 8.5),
].join('');

/** A pear-shaped dome of the Ukrainian Baroque on its drum: `r` is the drum's half-width. */
const dome = (x: number, y: number, r: number, drum: number) =>
  [
    `M${x - r} 0V${y}h${-r * 0.15}v${-r * 0.2}h${r * 0.15}`,
    `c${-r * 0.6} ${-r * 0.7} ${r * 0.1} ${-r * 1.3} ${r * 0.65} ${-r * 1.6}`,
    `v${-r * 0.4}c${-r * 0.25} ${-r * 0.35} ${r * 0.15} ${-r * 0.65} ${r * 0.28} ${-r * 0.8}`,
    `v${-drum}h${r * 0.14}v${drum}`,
    `c${r * 0.13} ${r * 0.15} ${r * 0.53} ${r * 0.45} ${r * 0.28} ${r * 0.8}v${r * 0.4}`,
    `c${r * 0.55} ${r * 0.3} ${r * 1.25} ${r * 0.9} ${r * 0.65} ${r * 1.6}`,
    `h${r * 0.15}v${r * 0.2}h${-r * 0.15}V0Z`,
  ].join('');

/** A cathedral with one high dome and four lower ones. */
export const cathedral = [
  'M-24 0V-19H24V0Z',
  dome(-19, -23, 3.6, 4),
  dome(19, -23, 3.6, 4),
  dome(-10, -26, 3.8, 4),
  dome(10, -26, 3.8, 4),
  dome(0, -31, 6, 5),
].join('');

export const church = [
  'M-12 0V-12H12V0Z',
  dome(-8.5, -14, 2.4, 3),
  dome(8.5, -14, 2.4, 3),
  dome(0, -19, 3.8, 4),
].join('');

/** Treetops along the edge of the high bank. */
export const trees = Array.from({ length: 46 }, (_, i) => ({
  x: i * 20.4 - 6,
  r: 9 + ((i * 7) % 6),
  y: 303 + ((i * 5) % 7),
}));

/** Glints of the sunset on the Dnipro, narrower further from the light. */
export const glints = Array.from({ length: 22 }, (_, i) => ({
  x: 450 + (((i * 67) % 240) - 120) * (0.35 + i / 26),
  y: 466 + i * 7.6,
  length: 26 + ((i * 31) % 60),
}));
