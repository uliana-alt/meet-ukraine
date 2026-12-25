/** Rockets seen from the side, drawn in metres, standing on y = 0. */
interface Part {
  /** Middle of the part, across the rocket. */
  x: number;
  bottom: number;
  height: number;
  width: number;
  /** Ends in a point rather than flat. */
  nose?: boolean;
  /** Made in Dnipro. */
  dnipro?: boolean;
}

const rockets = {
  // Two of the four boosters are hidden behind the two in front.
  energia: [
    { x: 0, bottom: 0, height: 58.8, width: 7.75, nose: true },
    { x: -6, bottom: 0, height: 40, width: 3.9, nose: true, dnipro: true },
    { x: 6, bottom: 0, height: 40, width: 3.9, nose: true, dnipro: true },
  ],
  zenit: [
    { x: 0, bottom: 0, height: 32.9, width: 3.9, dnipro: true },
    { x: 0, bottom: 33.3, height: 11.1, width: 3.9, dnipro: true },
    { x: 0, bottom: 44.8, height: 14.8, width: 4.1, nose: true },
  ],
  antares: [
    // The length of the first stage is approximate.
    { x: 0, bottom: 0, height: 27.6, width: 3.9, dnipro: true },
    { x: 0, bottom: 28, height: 14.5, width: 3.9, nose: true },
  ],
  vega: [
    { x: 0, bottom: 0, height: 11.7, width: 3 },
    { x: 0, bottom: 12, height: 8.1, width: 1.9 },
    { x: 0, bottom: 20.4, height: 3.8, width: 1.9 },
    // Only the engine of this stage is from Dnipro.
    { x: 0, bottom: 24.2, height: 0.9, width: 1.2, dnipro: true },
    { x: 0, bottom: 25.2, height: 4.8, width: 2.6, nose: true },
  ],
} satisfies Record<string, Part[]>;

export type RocketName = keyof typeof rockets;

function partPath({ x, bottom, height, width, nose }: Part): string {
  const left = x - width / 2;
  const right = x + width / 2;
  const top = -(bottom + height);
  if (!nose) return `M${left} ${-bottom}V${top}H${right}V${-bottom}Z`;
  const shoulder = top + width * 1.3;
  return `M${left} ${-bottom}V${shoulder}C${left} ${top + width * 0.5} ${x - width * 0.15} ${top} ${x} ${top}C${x + width * 0.15} ${top} ${right} ${top + width * 0.5} ${right} ${shoulder}V${-bottom}Z`;
}

/** The outlines of a rocket, with the parts made in Dnipro kept apart. */
export function rocketPaths(name: RocketName) {
  const parts: Part[] = rockets[name];
  const join = (dnipro: boolean) =>
    parts
      .filter((part) => Boolean(part.dnipro) === dnipro)
      .map(partPath)
      .join('');
  return { dnipro: join(true), others: join(false) };
}
