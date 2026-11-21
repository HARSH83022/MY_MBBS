/**
 * Currency conversion utilities and live exchange benchmarks
 * Rule: Always pair abroad currencies with a dated INR benchmark
 */

export interface CurrencyBenchmark {
  code: string;
  name: string;
  symbol: string;
  rateToInr: number;
  asOfDate: string; // YYYY-MM-DD
}

export const CURRENCY_BENCHMARKS: Record<string, CurrencyBenchmark> = {
  USD: { code: 'USD', name: 'US Dollar', symbol: '$', rateToInr: 85.2, asOfDate: '2026-02-15' },
  EUR: { code: 'EUR', name: 'Euro', symbol: '€', rateToInr: 91.8, asOfDate: '2026-02-15' },
  KZT: { code: 'KZT', name: 'Kazakhstani Tenge', symbol: '₸', rateToInr: 0.17, asOfDate: '2026-02-15' },
  UZS: { code: 'UZS', name: 'Uzbekistani Som', symbol: 'soʻm', rateToInr: 0.0066, asOfDate: '2026-02-15' },
  GEL: { code: 'GEL', name: 'Georgian Lari', symbol: '₾', rateToInr: 30.8, asOfDate: '2026-02-15' },
  RUB: { code: 'RUB', name: 'Russian Ruble', symbol: '₽', rateToInr: 0.92, asOfDate: '2026-02-15' },
  PHP: { code: 'PHP', name: 'Philippine Peso', symbol: '₱', rateToInr: 1.48, asOfDate: '2026-02-15' },
  INR: { code: 'INR', name: 'Indian Rupee', symbol: '₹', rateToInr: 1.0, asOfDate: '2026-02-15' },
};

export function convertToInr(amount: number, currencyCode: string): number {
  const benchmark = CURRENCY_BENCHMARKS[currencyCode];
  if (!benchmark) return amount;
  return Math.round(amount * benchmark.rateToInr);
}

export function getCurrencyMeta(currencyCode: string): CurrencyBenchmark {
  return CURRENCY_BENCHMARKS[currencyCode] || CURRENCY_BENCHMARKS.INR;
}
