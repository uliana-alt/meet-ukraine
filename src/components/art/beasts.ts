/**
 * Beasts invented for this site in the spirit of Ukrainian naive art: flat
 * bright colours, rows of dots, flowers for fur. They copy no painting of
 * Maria Prymachenko's, because her works are under copyright.
 */
const around = (count: number, make: (angle: number, i: number) => string) =>
  Array.from({ length: count }, (_, i) => make((i * 360) / count, i)).join('');
const at = (x: number, y: number, html: string, turn = 0, size = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})">${html}</g>`;

export const daisy = (r: number, petals: string, heart: string, count = 8) =>
  around(
    count,
    (angle) =>
      `<ellipse fill="${petals}" cy="${-r * 0.64}" rx="${r * 0.25}" ry="${r * 0.38}" transform="rotate(${angle})"/>`,
  ) +
  `<circle r="${r * 0.32}" fill="${heart}"/><circle r="${r * 0.12}" fill="#fff"/>`;

/** A shape with a row of white dots just inside its edge. */
const dotted = (d: string, fill: string, inner: string, gap = 15) =>
  `<path fill="${fill}" d="${d}"/><path fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 ${gap}" d="${inner}"/>`;

const eye = (x: number, y: number, r: number, iris: string) =>
  at(
    x,
    y,
    `<path stroke="#10203a" stroke-width="${r * 0.16}" stroke-linecap="round" d="M${-r} ${-r * 0.5}l${-r * 0.4} ${-r * 0.5}M${-r * 0.45} ${-r * 0.8}l${-r * 0.2} ${-r * 0.6}M${r * 0.45} ${-r * 0.8}l${r * 0.2} ${-r * 0.6}M${r} ${-r * 0.5}l${r * 0.4} ${-r * 0.5}"/>` +
      `<ellipse rx="${r * 1.1}" ry="${r * 0.85}" fill="#fff"/><circle r="${r * 0.62}" fill="${iris}"/><circle r="${r * 0.32}" fill="#10203a"/><circle cx="${r * 0.14}" cy="${-r * 0.16}" r="${r * 0.12}" fill="#fff"/>`,
  );

const leg = (
  x: number,
  y: number,
  height: number,
  fill: string,
  band: string,
) =>
  at(
    x,
    y,
    `<path fill="${fill}" d="M-22 0H22L20 ${height - 14}Q38 ${height - 12} 36 ${height}H-24Z"/>` +
      [0.3, 0.5, 0.7]
        .map(
          (part) =>
            `<path stroke="${band}" stroke-width="8" stroke-linecap="round" d="M-14 ${height * part}H14"/>`,
        )
        .join(''),
  );

const maneHead =
  around(
    16,
    (angle, i) =>
      `<path fill="${i % 2 ? '#f7c62f' : '#f0642a'}" transform="rotate(${angle})" d="M-17-58C-34-104-16-134 0-142 16-134 34-104 17-58Z"/>`,
  ) +
  around(
    16,
    (angle, i) =>
      `<circle fill="${i % 2 ? '#d4302b' : '#fff'}" cy="-108" r="6" transform="rotate(${angle})"/>`,
  ) +
  `<circle r="76" fill="#4aa3e0"/><circle r="66" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 14.8"/>` +
  eye(-26, -14, 17, '#2f8f4a') +
  eye(26, -14, 17, '#2f8f4a') +
  `<path fill="#d4302b" d="M-13 12H13Q8 28 0 29-8 28-13 12Z"/>` +
  `<path fill="none" stroke="#10203a" stroke-width="5" stroke-linecap="round" d="M0 29V36M-26 34Q-13 50 0 36 13 50 26 34"/>` +
  `<circle cx="-42" cy="20" r="9" fill="#f59ab5"/><circle cx="42" cy="20" r="9" fill="#f59ab5"/>`;

/** 560 by 400: a lion with a sunny mane and a flower on its tail. */
export const lion =
  `<path fill="none" stroke="#2f7fd0" stroke-width="20" stroke-linecap="round" d="M462 212C540 190 548 120 500 72"/>` +
  at(498, 58, daisy(46, '#d4302b', '#f7c62f', 9)) +
  leg(236, 284, 116, '#2468b4', '#f7c62f') +
  leg(420, 284, 116, '#2468b4', '#f7c62f') +
  dotted(
    'M150 200C200 120 400 118 456 180 496 226 486 300 446 318 380 336 230 336 176 318 130 300 124 244 150 200Z',
    '#4aa3e0',
    'M168 206C214 140 390 136 442 190 474 230 468 288 436 302 376 318 236 318 184 302 146 286 146 244 168 206Z',
  ) +
  at(300, 190, daisy(32, '#d4302b', '#f7c62f')) +
  at(376, 184, daisy(28, '#fff', '#f0642a')) +
  at(336, 252, daisy(34, '#f7c62f', '#2f8f4a')) +
  at(416, 250, daisy(30, '#d4302b', '#f7c62f')) +
  at(262, 268, daisy(26, '#fff', '#d4302b')) +
  leg(190, 296, 104, '#4aa3e0', '#d4302b') +
  leg(380, 296, 104, '#4aa3e0', '#d4302b') +
  at(150, 160, maneHead);
export const lionHead = at(150, 150, maneHead);

const longHead =
  `<path fill="#2f8f4a" d="M64-40C60-90 86-112 112-116 112-80 100-50 84-32ZM30-46C16-90 34-118 58-128 66-92 62-64 52-42Z"/>` +
  `<path fill="none" stroke="#d4302b" stroke-width="9" stroke-linecap="round" d="M-64 26C-92 34-96 58-118 56"/>` +
  dotted(
    'M-74 6C-70-34-10-58 44-48 94-38 104 10 78 34 40 58-68 48-74 6Z',
    '#f0642a',
    'M-60 6C-54-24-8-44 42-36 82-28 88 8 68 24 36 42-54 34-60 6Z',
    14,
  ) +
  eye(20, -8, 17, '#2a63b5') +
  `<path fill="none" stroke="#10203a" stroke-width="5" stroke-linecap="round" d="M-68 18Q-34 38 2 24"/><circle cx="-54" cy="-6" r="5" fill="#10203a"/>`;
const neck =
  `<path fill="none" stroke="#f0642a" stroke-width="72" d="M206 372C120 330 214 210 156 116"/>` +
  [
    [160, 160],
    [172, 206],
    [164, 252],
    [160, 298],
    [178, 340],
  ]
    .map(([x = 0, y = 0], i) =>
      at(x, y, daisy(22, i % 2 ? '#fff' : '#f7c62f', '#9f1b3b', 7)),
    )
    .join('');

/** 520 by 500: it has a long neck, a tail of leaves and no name. */
export const nameless =
  [-64, -36, -8, 20, 48]
    .map((turn, i) =>
      at(
        378,
        338,
        `<path fill="${['#2f8f4a', '#4aa3e0', '#f7c62f', '#4aa3e0', '#2f8f4a'][i]}" d="M0 0C-46-60-34-130 0-164 34-130 46-60 0 0Z"/>` +
          at(0, -104, daisy(24, '#d4302b', '#fff')),
        turn + 38,
      ),
    )
    .join('') +
  leg(224, 402, 98, '#c94a18', '#f7c62f') +
  leg(356, 402, 98, '#c94a18', '#f7c62f') +
  dotted(
    'M170 350C190 286 340 278 396 326 430 366 400 430 330 440 240 448 160 420 170 350Z',
    '#f0642a',
    'M186 352C206 302 332 296 382 336 410 368 384 416 326 424 246 432 178 410 186 352Z',
  ) +
  neck +
  at(260, 366, daisy(30, '#4aa3e0', '#fff')) +
  at(330, 362, daisy(32, '#f7c62f', '#9f1b3b')) +
  leg(262, 416, 84, '#f0642a', '#fff') +
  leg(318, 416, 84, '#f0642a', '#fff') +
  at(140, 92, longHead);
export const namelessHead = neck + at(140, 92, longHead);

/** 240 by 170: small, round, with a meadow on its back. */
export const hedgehog =
  [
    [66, 66, 28, '#d4302b'],
    [104, 42, 32, '#f7c62f'],
    [148, 42, 30, '#f59ab5'],
    [186, 68, 30, '#fff'],
    [208, 104, 24, '#d4302b'],
  ]
    .map(([x, y, r, colour]) =>
      at(Number(x), Number(y), daisy(Number(r), String(colour), '#f0642a')),
    )
    .join('') +
  dotted(
    'M14 126C40 60 90 48 134 50 190 54 226 92 222 140 200 156 60 158 14 126Z',
    '#2f8f4a',
    'M42 122C62 78 96 64 134 66 176 70 206 98 206 132 180 142 80 142 42 122Z',
  ) +
  eye(66, 108, 12, '#9f1b3b') +
  `<circle cx="14" cy="126" r="9" fill="#10203a"/><path fill="none" stroke="#10203a" stroke-width="4" stroke-linecap="round" d="M34 134Q48 140 60 132"/>` +
  `<path stroke="#f7c62f" stroke-width="13" stroke-linecap="round" d="M80 142v16M116 144v14M154 144v14M190 142v16"/>`;
