/** One ear of wheat, growing up from 0,0: pairs of grains, a tip and beards. */
export const ear = [
  ...[0, 1, 2, 3, 4, 5].map((i) => {
    const y = -9 - i * 5.5;
    return `M0 ${y}C-6 ${y - 1} -7 ${y - 7} -4 ${y - 10}C-1 ${y - 8} 0 ${y - 4} 0 ${y}C6 ${y - 1} 7 ${y - 7} 4 ${y - 10}C1 ${y - 8} 0 ${y - 4} 0 ${y}Z`;
  }),
  'M0 -40C-3 -45 -2 -50 0 -53C2 -50 3 -45 0 -40Z',
].join('');

/**
 * A strip of a dense field, `width` wide, that can stand beside a copy of
 * itself. The rows go from the back to the front.
 */
export const width = 400;
export const rows = [0, 1, 2].map((row) =>
  Array.from({ length: 16 }, (_, i) => ({
    x: Math.round(i * 25 + row * 8 + ((i * 7) % 5)),
    y: 62 + row * 20 + ((i * 11 + row * 5) % 17),
    lean: ((i * 13 + row * 7) % 9) - 4,
  })),
);
