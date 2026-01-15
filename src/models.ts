export type DiscountType = 'percentage' | 'absolute';

export interface Discount {
  id: string;
  type: DiscountType;
  // percentage as 0.10 for 10% when type === 'percentage'
  percentage?: number;
  // absolute amount in same currency when type === 'absolute'
  amount?: number;
  startDate: string; // ISO date string (YYYY-MM-DD)
  endDate: string; // inclusive
}

export interface Article {
  id: string;
  name: string;
  slogan?: string;
  // net price (cost basis) in currency units
  netPrice: number;
  // VAT ratio, e.g. 0.19 for 19%
  vatRatio: number;
  // regular sales price (gross), required as per requirements
  salesPrice: number;
  discounts?: Discount[];
}

export function parseDate(dateStr: string): Date {
  // Interpret dateStr as yyyy-mm-dd local date
  const [y, m, d] = dateStr.split('-').map((s) => Number(s));
  return new Date(Date.UTC(y, m - 1, d));
}

export function isDateInRange(target: Date, startISO: string, endISO: string): boolean {
  const start = parseDate(startISO).getTime();
  const end = parseDate(endISO).getTime();
  const t = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth(), target.getUTCDate())).getTime();
  return t >= start && t <= end;
}