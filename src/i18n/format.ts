import type { FactValue } from '../content/schemas';
import type { UiKey } from './index';

/** Units that `Intl` does not know, with their text in the UI files. */
const customUnits: Partial<Record<string, UiKey>> = {
  tonne: 'unit.tonne',
  'square-kilometer': 'unit.squareKilometer',
};

function formatDate(value: string, locale: string): string {
  const [year = 0, month, day] = value.split('-').map(Number);
  if (month === undefined) return String(year);
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: day === undefined ? undefined : 'numeric',
    timeZone: 'UTC',
  }).format(Date.UTC(year, month - 1, day ?? 1));
}

/** Writes a shared fact's value the way the given language does. */
export function formatFactValue(
  fact: FactValue,
  locale: string,
  t: (key: UiKey) => string,
): string {
  if (fact.type === 'date') return formatDate(fact.value, locale);

  const customUnit = fact.unit && customUnits[fact.unit];
  if (customUnit) {
    const number = new Intl.NumberFormat(locale).format(fact.value);
    return t(customUnit).replace('{value}', number);
  }
  return new Intl.NumberFormat(
    locale,
    fact.unit && { style: 'unit', unit: fact.unit },
  ).format(fact.value);
}
