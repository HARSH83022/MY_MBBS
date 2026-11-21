/**
 * Number and string formatters tailored to Indian Lakhs/Crores and International Standards
 */

export function formatInrCurrency(amount: number | null | undefined, options: { short?: boolean } = {}): string {
  if (amount === null || amount === undefined) {
    return 'Not confirmed';
  }

  if (options.short) {
    if (amount >= 10000000) {
      const cr = amount / 10000000;
      return `₹${cr.toFixed(cr % 1 === 0 ? 0 : 2)} Cr`;
    }
    if (amount >= 100000) {
      const l = amount / 100000;
      return `₹${l.toFixed(l % 1 === 0 ? 0 : 2)} Lakh`;
    }
    return `₹${amount.toLocaleString('en-IN')}`;
  }

  return `₹${amount.toLocaleString('en-IN')}`;
}

export function formatOriginalCurrency(
  amount: number | null | undefined,
  currencyCode: string
): string {
  if (amount === null || amount === undefined) {
    return 'Not confirmed';
  }
  return `${currencyCode} ${amount.toLocaleString('en-US')}`;
}

export function formatDateString(dateStr: string): string {
  if (!dateStr) return 'Unrecorded';
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}
