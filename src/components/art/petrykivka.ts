/**
 * Flowers in the manner of Petrykivka painting, put together from its basic
 * brush strokes: a drop that is thin at the start and round at the end.
 * Everything here is drawn for this site; no artist's work is copied.
 */
export const paint = {
  red: '#d4302b',
  crimson: '#9f1b3b',
  orange: '#f08a1f',
  yellow: '#f7c62f',
  blue: '#2a63b5',
  green: '#2f7a3a',
  dark: '#1d5230',
} as const;
type Colour = keyof typeof paint;

/** One brush stroke from (0, 0) upwards. */
const drop = (length: number, width: number) =>
  `M0 0C${width * 0.2} ${-length * 0.3} ${width} ${-length * 0.55} ${width * 0.75} ${-length * 0.85}` +
  `C${width * 0.5} ${-length * 1.05} ${-width * 0.5} ${-length * 1.05} ${-width * 0.75} ${-length * 0.85}` +
  `C${-width} ${-length * 0.55} ${-width * 0.2} ${-length * 0.3} 0 0Z`;

const stroke = (
  colour: Colour,
  length: number,
  width: number,
  angle: number,
  x = 0,
  y = 0,
) =>
  `<path fill="${paint[colour]}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(1)})" d="${drop(length, width)}"/>`;
const dot = (colour: Colour, x: number, y: number, r: number) =>
  `<circle fill="${paint[colour]}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
const times = (count: number, make: (index: number) => string) =>
  Array.from({ length: count }, (_, index) => make(index)).join('');

/** A round flower: petals, lighter strokes over them, a ring of dots. */
export const flower = (r: number, petals: Colour, inner: Colour, count = 9) =>
  times(count, (i) => stroke(petals, r, (r * 2.7) / count, (i * 360) / count)) +
  times(count, (i) =>
    [-9, 0, 9]
      .map((turn) =>
        stroke(
          inner,
          r * (turn ? 0.62 : 0.76),
          r * 0.05,
          (i * 360) / count + turn,
        ),
      )
      .join(''),
  ) +
  dot('dark', 0, 0, r * 0.25) +
  times(10, (i) =>
    dot(
      'yellow',
      Math.cos((i * Math.PI) / 5) * r * 0.25,
      Math.sin((i * Math.PI) / 5) * r * 0.25,
      r * 0.05,
    ),
  ) +
  dot(petals, 0, 0, r * 0.11);

/** A bud that opens upwards. */
export const bud = (r: number, petals: Colour, inner: Colour) =>
  [-52, 52, -28, 28, 0]
    .map((angle) => stroke(petals, r * 1.3, r * 0.3, angle))
    .join('') +
  [-40, -14, 14, 40]
    .map((angle) => stroke(inner, r * 0.95, r * 0.07, angle))
    .join('') +
  [-75, -25, 25, 75]
    .map((angle) => stroke('green', r * 0.55, r * 0.13, angle))
    .join('');

/** A leaf with a serrated edge, made of short strokes on both sides. */
export const leaf = (length: number) =>
  times(7, (i) => {
    const at = i / 7;
    const size = length * 0.36 * Math.sin((at * 0.8 + 0.2) * Math.PI) + 3;
    return [-1, 1]
      .map((side) =>
        stroke(
          i % 2 ? 'green' : 'dark',
          size,
          size * 0.24,
          side * 48,
          0,
          -length * at,
        ),
      )
      .join('');
  }) + stroke('dark', length * 1.05, length * 0.045, 0);

/** A bunch of guelder rose berries, hanging down. */
export const berries = (r: number) =>
  [4, 5, 4, 3, 1]
    .flatMap((count, row) =>
      Array.from(
        { length: count },
        (_, i) =>
          dot('red', (i - (count - 1) / 2) * r * 2, row * r * 1.75, r) +
          dot('yellow', (i - (count - 1) / 2) * r * 2, row * r * 1.75, r * 0.2),
      ),
    )
    .join('');

/** A thin twig with drops on both sides, bent to one side. */
export const twig = (length: number, colour: Colour, side: 1 | -1 = 1) =>
  times(8, (i) => {
    const at = (i + 1) / 8;
    const x = side * length * 0.35 * at * at;
    const y = -length * at;
    const size = length * 0.17 * (1.15 - at * 0.6);
    return [-1, 1]
      .map((s) =>
        stroke(colour, size, size * 0.26, s * 50 + side * 30 * at, x, y),
      )
      .join('');
  }) +
  `<path fill="none" stroke="${paint.green}" stroke-width="${length * 0.022}" stroke-linecap="round" d="M0 0Q0 ${-length * 0.55} ${side * length * 0.35} ${-length}"/>`;
