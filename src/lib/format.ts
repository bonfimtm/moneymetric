/** Spanish (Spain) locale — e.g. 1.234.567,89 € */
export const LOCALE = 'es-ES';

const currencyFormatter = new Intl.NumberFormat(LOCALE, {
  style: 'currency',
  currency: 'EUR',
  useGrouping: true,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const decimalFormatter = new Intl.NumberFormat(LOCALE, {
  useGrouping: true,
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const integerFormatter = new Intl.NumberFormat(LOCALE, {
  useGrouping: true,
  maximumFractionDigits: 0,
});

export function formatCurrency(value: number): string {
  return currencyFormatter.format(value);
}

export function formatNumber(value: number): string {
  return decimalFormatter.format(value);
}

export function formatInteger(value: number): string {
  return integerFormatter.format(value);
}

export function formatPercent(value: number): string {
  return `${decimalFormatter.format(value)}\u00a0%`;
}

/** Format a numeric value for use in a text input (Spanish grouping & decimals). */
export function formatInputNumber(
  value: number,
  maximumFractionDigits = 2
): string {
  return new Intl.NumberFormat(LOCALE, {
    useGrouping: true,
    minimumFractionDigits: 0,
    maximumFractionDigits,
  }).format(value);
}

/**
 * Parse user input in Spanish format (1.234.567,89) or plain digits.
 * Also accepts a dot as decimal separator while typing (6.5).
 */
export function parseSpanishNumber(input: string): number {
  let s = input.trim().replace(/\s/g, '');
  if (!s) return NaN;

  const lastComma = s.lastIndexOf(',');
  const lastDot = s.lastIndexOf('.');

  if (lastComma > lastDot) {
    s = s.replace(/\./g, '').replace(',', '.');
  } else if (lastDot > lastComma) {
    const fraction = s.slice(lastDot + 1);
    if (fraction.length === 3 && !s.includes(',')) {
      s = s.replace(/\./g, '');
    }
  } else if (lastComma !== -1) {
    s = s.replace(',', '.');
  }

  const value = Number(s);
  return Number.isFinite(value) ? value : NaN;
}
