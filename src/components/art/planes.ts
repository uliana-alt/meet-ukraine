/** Aircraft seen from above, nose up, drawn in metres around the middle of the fuselage. */
interface Plan {
  length: number;
  span: number;
  body: number;
  /** Leading edge at the root and tip, and the chords there. */
  wing: { root: number; tip: number; rootChord: number; tipChord: number };
  /** Distances of the engines from the centre line. */
  engines: number[];
  tail: { span: number; chord: number };
  twinFin?: boolean;
}

const plans = {
  mriya: {
    length: 84,
    span: 88.4,
    body: 7.4,
    wing: { root: -14, tip: 10, rootChord: 17, tipChord: 4 },
    engines: [12, 20, 28],
    tail: { span: 32, chord: 6 },
    twinFin: true,
  },
  ruslan: {
    length: 69,
    span: 73.7,
    body: 7.4,
    wing: { root: -12, tip: 9, rootChord: 14, tipChord: 4 },
    engines: [12, 20],
    tail: { span: 25, chord: 6 },
  },
  muromets: {
    length: 17,
    span: 31,
    body: 1.4,
    wing: { root: -4, tip: -4, rootChord: 3, tipChord: 3 },
    engines: [2.8, 5.4],
    tail: { span: 7, chord: 2.2 },
  },
  jumbo: {
    length: 76.3,
    span: 68.4,
    body: 6.5,
    wing: { root: -16, tip: 9, rootChord: 16, tipChord: 4 },
    engines: [11.7, 20.8],
    tail: { span: 22, chord: 6 },
  },
  neo: {
    length: 37.6,
    span: 35.8,
    body: 4,
    wing: { root: -5, tip: 3, rootChord: 7, tipChord: 1.6 },
    engines: [5.8],
    tail: { span: 12.5, chord: 3 },
  },
} satisfies Record<string, Plan>;

export type PlaneName = keyof typeof plans;

export function planePath(name: PlaneName): string {
  const { length, span, body, wing, engines, tail, ...rest }: Plan =
    plans[name];
  const nose = -length / 2;
  const end = length / 2;
  const b = body / 2;
  const tip = span / 2;
  const fuselage = `M0 ${nose}C${b} ${nose} ${b} ${nose + body} ${b} ${nose + body * 1.4}V${end - length * 0.22}L${b * 0.35} ${end}H${-b * 0.35}L${-b} ${end - length * 0.22}V${nose + body * 1.4}C${-b} ${nose + body} ${-b} ${nose} 0 ${nose}Z`;
  const wings = `M0 ${wing.root}L${tip} ${wing.tip}V${wing.tip + wing.tipChord}L0 ${wing.root + wing.rootChord}L${-tip} ${wing.tip + wing.tipChord}V${wing.tip}Z`;
  const t = tail.span / 2;
  const stabiliser = `M0 ${end - tail.chord * 1.5}L${t} ${end - tail.chord * 0.7}V${end}H${-t}V${end - tail.chord * 0.7}Z`;
  const pod = Math.max(length * 0.075, 1.2);
  const width = pod * 0.42;
  const pods = engines.flatMap((x) =>
    [x, -x].map((centre) => {
      const edge =
        wing.root + ((wing.tip - wing.root) * Math.abs(centre)) / tip;
      return `M${centre - width / 2} ${edge - pod * 0.7}h${width}v${pod}h${-width}Z`;
    }),
  );
  const fins = rest.twinFin
    ? [t, -t].map(
        (x) =>
          `M${x - 0.7} ${end - tail.chord * 1.4}h1.4v${tail.chord * 1.6}h-1.4Z`,
      )
    : [];
  return [fuselage, wings, stabiliser, ...pods, ...fins].join('');
}
