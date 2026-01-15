export type DiscountType = 'percentage' | 'absolute';
export interface Discount {
    id: string;
    type: DiscountType;
    percentage?: number;
    amount?: number;
    startDate: string;
    endDate: string;
}
export interface Article {
    id: string;
    name: string;
    slogan?: string;
    netPrice: number;
    vatRatio: number;
    salesPrice: number;
    discounts?: Discount[];
}
export declare function parseDate(dateStr: string): Date;
export declare function isDateInRange(target: Date, startISO: string, endISO: string): boolean;
