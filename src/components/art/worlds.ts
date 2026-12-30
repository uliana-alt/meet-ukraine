/**
 * What stands around each section of the Art chapter, so that it looks like
 * the art it tells about. Everything is drawn for this site: no work that is
 * still under copyright is copied.
 */
import { berries, bud, flower, leaf, paint, twig } from './petrykivka';

type Piece = [html: string, x: number, y: number, turn: number];
const place = ([html, x, y, turn]: Piece) =>
  `<g transform="translate(${x} ${y}) rotate(${turn})">${html}</g>`;
const all = (pieces: Piece[]) => pieces.map(place).join('');
const times = (count: number, make: (index: number) => string) =>
  Array.from({ length: count }, (_, index) => make(index)).join('');

/** A pattern that repeats across the top, and one that grows down both sides. */
export interface Frame {
  defs?: string;
  band: { width: number; html: string };
  side: { height: number; html: string };
}

/* Petrykivka: a vine with flowers on a whitewashed wall */
const vine: Piece[] = [
  [leaf(58), 62, 74, 62],
  [leaf(50), 56, 100, -70],
  [flower(38, 'red', 'yellow', 11), 84, 158, 0],
  [leaf(54), 72, 214, 118],
  [twig(74, 'orange', -1), 52, 262, -28],
  [bud(24, 'crimson', 'orange'), 30, 330, -38],
  [leaf(56), 42, 366, 66],
  [flower(31, 'blue', 'yellow'), 44, 436, 0],
  [leaf(48), 60, 494, 62],
  [berries(6), 104, 520, -8],
  [twig(70, 'blue', 1), 72, 604, 30],
  [flower(24, 'orange', 'crimson'), 58, 642, 0],
];
const garland: Piece[] = [
  [leaf(56), 70, 66, 82],
  [leaf(56), 70, 66, -82],
  [flower(38, 'red', 'yellow', 11), 70, 62, 0],
  [bud(20, 'blue', 'yellow'), 152, 72, 24],
  [twig(56, 'green', 1), 168, 78, 62],
  [flower(28, 'blue', 'yellow'), 250, 60, 0],
  [leaf(44), 268, 64, 96],
  [leaf(44), 232, 64, -96],
  [bud(20, 'crimson', 'orange'), 330, 72, -24],
  [berries(4.6), 196, 78, 0],
  [berries(4.6), 304, 78, 0],
];

/* Bilokur: a crowd of flowers that glow in the dark */
const petal = (length: number, width: number) =>
  `M0 0C${-width} ${-length * 0.3} ${-width} ${-length} 0 ${-length}S${width} ${-length * 0.3} 0 0Z`;
/** Rings of petals, each smaller and lighter than the one under it. */
const bloom = (r: number, count: number, wide: number, colours: string[]) =>
  colours
    .map((colour, ring) => {
      const size = r * (1 - ring / (colours.length + 0.6));
      return `<g fill="${colour}" stroke="#12131c" stroke-opacity=".3">${times(
        count,
        (i) =>
          `<path transform="rotate(${Math.round(((i + (ring % 2) / 2) * 360) / count)})" d="${petal(Math.round(size), Math.round(size * wide))}"/>`,
      )}</g>`;
    })
    .join('') +
  `<circle r="${r * 0.13}" fill="#f9d65c"/><circle r="${r * 0.06}" fill="#c9772b"/>`;
export const blooms: Record<string, string> = {
  peony: bloom(50, 7, 0.62, ['#8f1d45', '#c43a68', '#e8779b', '#f9c1d1']),
  dahlia: bloom(46, 13, 0.24, ['#9c2415', '#d24a24', '#f07f38', '#fbc168']),
  white: bloom(34, 10, 0.32, ['#cfd8e6', '#ffffff', '#fff3cf']),
  poppy: bloom(40, 5, 0.85, ['#b3161b', '#e5352c', '#5a0d18']),
  bell: bloom(26, 5, 0.75, ['#2f4fb0', '#6f8fe8', '#e6ecff']),
  sun: bloom(30, 12, 0.3, ['#c9851a', '#f5b82e', '#fde08a']),
  green:
    '<path fill="#2c5a36" d="M0 0C-26-20-24-64 0-88 24-64 26-20 0 0Z"/><path fill="none" stroke="#6c9a55" stroke-width="2" d="M0 0V-80M0-20L-12-34M0-20L12-34M0-42L-11-55M0-42L11-55"/>',
};
const crowd = (
  pieces: [name: string, x: number, y: number, turn: number, size?: number][],
) =>
  pieces
    .map(
      ([name, x, y, turn, size = 1]) =>
        `<use href="#bilokur-${name}" transform="translate(${x} ${y}) rotate(${turn}) scale(${size})"/>`,
    )
    .join('');

/* Narbut: the engraved lines of a banknote */
const wave = (
  length: number,
  period: number,
  across: number,
  middle: number,
  upright: boolean,
) =>
  times(9, (line) => {
    const points = Array.from({ length: length / 10 + 1 }, (_, i) => {
      const along = i * 10;
      const turn = (along * 2 * Math.PI) / period;
      const off = Math.round(
        middle + across * Math.sin(turn + (line * Math.PI) / 9),
      );
      return upright ? `${off} ${along}` : `${along} ${off}`;
    });
    return `<path stroke="${line % 3 ? '#b4741a' : '#27598c'}" d="M${points.join('L')}"/>`;
  });
export const rosette = (r: number, leaves: number) =>
  `<circle r="${r}" fill="#f1e7c9" stroke="none"/>` +
  times(6, (line) => {
    const points = Array.from({ length: 121 }, (_, i) => {
      const angle = (i * Math.PI) / 60;
      const size =
        r * (0.68 + 0.3 * Math.cos(leaves * angle + (line * Math.PI) / 3));
      return `${(size * Math.cos(angle)).toFixed(1)} ${(size * Math.sin(angle)).toFixed(1)}`;
    });
    return `<path stroke="${line % 2 ? '#27598c' : '#c2451e'}" d="M${points.join('L')}"/>`;
  }) +
  `<circle r="${r * 0.3}" fill="#f0b63a" stroke="#27598c" stroke-width="2"/>`;
/** A baroque scroll with a leaf. */
const scroll =
  '<path stroke="#27598c" stroke-width="5" stroke-linecap="round" d="M0 0C4-34 34-52 50-34 62-18 48-2 36-8 28-14 34-24 41-21"/><path fill="#c2451e" stroke="none" d="M6-18C-10-26-14-44-6-58 6-48 12-34 6-18Z"/>';
const engraved = (html: string) => `<g fill="none">${html}</g>`;

/* Ripyn: the woven sashes of the Cossacks he painted */
const lozenge = (x: number, y: number) =>
  `<g transform="translate(${x} ${y})"><path fill="#f1c24b" d="M0-46L30 0 0 46-30 0Z"/><path fill="#701520" d="M0-33L21 0 0 33-21 0Z"/><path fill="#fdf0d0" d="M0-20L12 0 0 20-12 0Z"/><path fill="#2c8577" d="M0-10L6 0 0 10-6 0Z"/></g>`;
const carnation = (x: number, y: number, turn: number) =>
  `<g transform="translate(${x} ${y}) rotate(${turn})"><path fill="none" stroke="#2c8577" stroke-width="4" d="M0 34V4M0 26Q-16 24-20 8M0 26Q16 24 20 8"/><path fill="#f1c24b" d="M0 8L-24-8-16-14-20-26-8-22 0-32 8-22 20-26 16-14 24-8Z"/><path fill="#d8402f" d="M0 2L-12-10 0-20 12-10Z"/></g>`;
const teeth = (length: number) =>
  times(length / 20, (i) => `M${i * 20} 0l10 10 10-10Z`);
/** One length of a sash, lying down: it is turned to hang at the sides. */
const sash = (length: number) =>
  `<path fill="#8f1f2a" d="M0 8H${length}V116H0Z"/><path fill="#f1c24b" d="M0 8H${length}V13H0ZM0 111H${length}V116H0Z"/><path fill="#2c8577" d="M0 13H${length}V22H0ZM0 102H${length}V111H0Z"/><path transform="translate(0 22)" fill="#fdf0d0" d="${teeth(length)}"/><path transform="matrix(1 0 0 -1 0 102)" fill="#fdf0d0" d="${teeth(length)}"/>`;

export const frames: Record<string, Frame> = {
  ripyn: {
    band: {
      width: 240,
      html: `${sash(240)}<g transform="translate(60 62) rotate(90) scale(.68)">${lozenge(0, 0)}</g><g transform="translate(180 62) scale(.95)">${carnation(0, -2, 0)}</g>`,
    },
    side: {
      height: 240,
      html: `<g transform="matrix(0 1 -1 0 124 0)">${sash(240)}</g><g transform="translate(62 60) scale(.72)">${lozenge(0, 0)}</g>${carnation(62, 180, 0)}`,
    },
  },
  petrykivka: {
    band: {
      width: 360,
      html: `<path fill="none" stroke="${paint.green}" stroke-width="3" d="M0 72Q90 36 180 72T360 72"/>${all(garland)}`,
    },
    side: {
      height: 700,
      html: `<path fill="none" stroke="${paint.green}" stroke-width="4" d="M58 0C46 44 90 100 84 170S20 350 44 440S86 600 58 700"/>${all(vine)}`,
    },
  },
  bilokur: {
    defs: Object.entries(blooms)
      .map(([name, html]) => `<g id="bilokur-${name}">${html}</g>`)
      .join(''),
    band: {
      width: 480,
      html: crowd([
        ['green', 60, 37, 150],
        ['green', 130, 27, 200],
        ['green', 215, 37, 165],
        ['green', 300, 33, 200],
        ['green', 400, 39, 160],
        ['green', 440, 27, 205],
        ['bell', 108, 96, 10, 0.9],
        ['sun', 180, 96, 0, 0.85],
        ['white', 276, 90, 0, 0.9],
        ['bell', 352, 98, 30, 0.9],
        ['sun', 452, 94, 10, 0.7],
        ['dahlia', 60, 54, 0],
        ['poppy', 132, 46, 20, 0.95],
        ['peony', 222, 50, 0],
        ['bell', 292, 36, 0],
        ['dahlia', 340, 48, 12, 0.95],
        ['peony', 414, 52, 25, 0.86],
        ['poppy', 478, 46, 0, 0.9],
        ['poppy', -2, 46, 0, 0.9],
      ]),
    },
    side: {
      height: 760,
      html: crowd([
        ['green', 60, 60, 110],
        ['green', 50, 170, 80],
        ['green', 56, 290, 115],
        ['green', 60, 400, 70],
        ['green', 54, 520, 105],
        ['green', 60, 640, 80],
        ['green', 50, 700, 120],
        ['white', 88, 104, 0, 0.9],
        ['bell', 92, 238, 0],
        ['sun', 92, 356, 0, 0.9],
        ['bell', 96, 474, 20, 0.9],
        ['white', 90, 592, 10, 0.95],
        ['sun', 88, 716, 0, 0.8],
        ['poppy', 28, 118, 0, 0.9],
        ['peony', 46, 52, 0, 0.94],
        ['dahlia', 44, 184, 0],
        ['bell', 18, 246, 0, 0.9],
        ['peony', 40, 304, 20],
        ['poppy', 40, 400, 30, 0.95],
        ['dahlia', 36, 486, 10, 0.9],
        ['peony', 42, 566, 0, 0.9],
        ['bell', 20, 630, 40],
        ['dahlia', 50, 668, 0, 0.95],
        ['poppy', 26, 722, 0, 0.7],
      ]),
    },
  },
  narbut: {
    band: {
      width: 360,
      html: engraved(
        wave(360, 180, 26, 62, false) +
          place([rosette(46, 8), 90, 62, 0]) +
          place([rosette(34, 6), 270, 62, 0]) +
          place([scroll, 180, 116, 0]) +
          `<g transform="translate(180 116) scale(-1 1)">${scroll}</g>` +
          '<path stroke="#27598c" stroke-width="2" d="M0 6H360M0 11H360M0 118H360"/>',
      ),
    },
    side: {
      height: 480,
      html: engraved(
        wave(480, 160, 24, 58, true) +
          place([rosette(44, 8), 58, 120, 0]) +
          place([rosette(32, 6), 58, 360, 0]) +
          place([scroll, 58, 262, 0]) +
          `<g transform="translate(58 262) scale(-1 1)">${scroll}</g>` +
          '<path stroke="#27598c" stroke-width="2" d="M6 0V480M11 0V480M116 0V480"/>',
      ),
    },
  },
};

/** Things that hang in the air: across the top, and at the sides of wide screens. */
export interface Floating {
  band: string;
  /** `top` in percent of the section, `size` and `out` (beyond the edge) in rem. */
  peeks: {
    html: string;
    box: string;
    top: number;
    size: number;
    out: number;
    side: 'start' | 'end';
    move: 'drift' | 'turn' | 'still';
  }[];
}

/* Malevych: simple shapes in a white emptiness */
const slab = (
  x: number,
  y: number,
  width: number,
  height: number,
  turn: number,
  colour: string,
  drift: number,
) =>
  `<g class="drift" style="--d:${drift}"><rect x="${-width / 2}" y="${-height / 2}" width="${width}" height="${height}" fill="${colour}" transform="translate(${x} ${y}) rotate(${turn})"/></g>`;
const ink = '#14161a';
const red = '#d3291f';
const yellow = '#f3bd1d';
const blue = '#2350a8';

/* Delaunay: circles of pure colour, cut into quarters */
const discColours = [
  '#d9262b',
  '#1f4fa3',
  '#f6b81c',
  '#1d7a4a',
  '#f28a9f',
  '#14161a',
  '#f06a21',
  '#8a6fc0',
  '#6fb4dd',
];
export const disc = (r: number, shift: number) =>
  times(5, (ring) => {
    const size = Math.round(r * (1 - ring * 0.19));
    return times(
      4,
      (quarter) =>
        `<path fill="${discColours[(ring * 4 + quarter * 2 + shift) % discColours.length]}" transform="rotate(${quarter * 90})" d="M0 0V${-size}A${size} ${size} 0 0 1 ${size} 0Z"/>`,
    );
  });
const turning = (
  x: number,
  y: number,
  r: number,
  shift: number,
  turn: number,
) =>
  `<g transform="translate(${x} ${y})"><g class="turn" style="--d:${turn}">${disc(r, shift)}</g></g>`;

/* Archipenko: openings in bronze, with the sky behind them */
export const openings = (
  id: string,
  box: [number, number],
  paths: string[],
) => {
  const [width, height] = box;
  const shape = paths.join('');
  return (
    `<defs><clipPath id="${id}"><path d="${shape}"/></clipPath><linearGradient id="${id}-sky" x2="0" y2="1"><stop stop-color="#5fb0e6"/><stop offset="1" stop-color="#fde3bd"/></linearGradient></defs>` +
    `<path fill="none" stroke="#d29a63" stroke-width="9" d="${shape}"/>` +
    `<g clip-path="url(#${id})"><rect width="${width}" height="${height}" fill="url(#${id}-sky)"/>` +
    `<g class="drift" style="--d:${-width * 0.8}"><circle cx="${width / 2}" cy="${height * 0.45}" r="${Math.min(width, height) * 0.3}" fill="#ffb52e"/></g>` +
    `<path fill="none" stroke="#1d0e08" stroke-opacity=".5" stroke-width="16" transform="translate(4 5)" d="${shape}"/></g>`
  );
};

export const floating: Record<string, Floating> = {
  malevych: {
    band:
      slab(720, 130, 520, 30, -14, yellow, 160) +
      slab(560, 120, 128, 116, 9, ink, -120) +
      slab(800, 150, 210, 58, -14, red, 90) +
      slab(900, 74, 92, 70, -14, blue, -200) +
      slab(690, 212, 190, 12, 22, ink, 260) +
      slab(300, 90, 190, 44, 26, red, 140) +
      slab(220, 180, 240, 12, 26, ink, -180) +
      slab(1120, 90, 60, 150, 32, ink, 120) +
      slab(1230, 180, 230, 22, -20, blue, -140) +
      slab(1010, 200, 44, 44, 18, yellow, 200) +
      '<g class="drift" style="--d:-240"><circle cx="420" cy="196" r="24" fill="#d3291f"/></g>',
    peeks: [
      {
        html: '<path fill="#14161a" d="M14 20L176 6 192 172 26 188Z"/>',
        box: '0 0 200 200',
        top: 16,
        size: 11,
        out: 3.5,
        side: 'end',
        move: 'drift',
      },
      {
        html: '<path fill="#f3bd1d" d="M4 60L250 0 258 32 12 92Z"/><path fill="#d3291f" d="M60 96L170 70 186 138 76 164Z"/><path fill="#14161a" d="M20 200L230 150 232 158 22 208Z"/>',
        box: '0 0 260 210',
        top: 34,
        size: 13,
        out: 4.5,
        side: 'start',
        move: 'drift',
      },
      {
        html: '<path fill="#2350a8" d="M30 0L74 10 34 250 0 240Z"/><circle cx="112" cy="92" r="30" fill="#d3291f"/><path fill="#14161a" d="M70 170L170 200 167 209 67 179Z"/>',
        box: '0 0 170 250',
        top: 56,
        size: 9,
        out: 1.5,
        side: 'end',
        move: 'drift',
      },
      {
        html: '<path fill="#d3291f" d="M10 34L168 0 200 150 42 184Z"/>',
        box: '0 0 210 190',
        top: 76,
        size: 10,
        out: 4,
        side: 'start',
        move: 'drift',
      },
    ],
  },
  delaunay: {
    band:
      turning(90, 210, 150, 0, 200) +
      turning(330, 250, 120, 4, -260) +
      turning(560, 200, 140, 2, 180) +
      turning(780, 256, 110, 7, -220) +
      turning(980, 196, 135, 5, 240) +
      turning(1190, 250, 125, 1, -200) +
      turning(1390, 200, 140, 3, 220),
    peeks: [
      { top: 26, size: 22, out: 14, side: 'end' as const, shift: 1 },
      { top: 50, size: 19, out: 12, side: 'start' as const, shift: 6 },
      { top: 74, size: 22, out: 14, side: 'end' as const, shift: 3 },
    ].map(({ shift, ...rest }) => ({
      ...rest,
      html: disc(100, shift),
      box: '-100 -100 200 200',
      move: 'turn' as const,
    })),
  },
  archipenko: {
    band: openings(
      'holes',
      [1440, 260],
      [
        'M70 140C70 40 300 12 470 62 620 106 700 104 810 62 980 0 1360 14 1372 126 1380 236 1040 256 880 204 750 162 650 168 530 206 360 258 70 244 70 140Z',
      ],
    ),
    peeks: [
      {
        html: openings(
          'hole-a',
          [160, 420],
          [
            'M90 10C150 20 156 110 120 170 96 210 150 250 146 310 142 380 80 420 44 400 0 372 40 300 50 240 58 190 10 160 16 96 20 40 50 4 90 10Z',
          ],
        ),
        box: '-10 0 180 420',
        top: 24,
        size: 9,
        out: 1,
        side: 'end',
        move: 'still',
      },
      {
        html: openings(
          'hole-b',
          [180, 300],
          [
            'M90 10C150 10 174 70 160 140 150 190 170 230 140 270 104 304 60 290 50 240 42 200 10 170 12 110 16 50 40 10 90 10Z',
          ],
        ),
        box: '0 0 180 300',
        top: 48,
        size: 9,
        out: 1.5,
        side: 'start',
        move: 'still',
      },
      {
        html: openings(
          'hole-c',
          [160, 420],
          [
            'M60 10C110 0 150 60 140 130 132 190 90 200 96 250 102 300 150 320 130 370 110 416 40 412 20 350 0 280 50 230 44 170 38 120 0 100 14 60 22 30 40 14 60 10Z',
          ],
        ),
        box: '-10 0 180 420',
        top: 72,
        size: 9,
        out: 1,
        side: 'end',
        move: 'still',
      },
    ],
  },
};
