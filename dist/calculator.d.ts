import { Article, Discount } from './models';
export interface PriceResult {
    articleId: string;
    articleName: string;
    dateISO: string;
    grossPrice: number;
    netPrice: number;
    appliedDiscount?: Discount | null;
}
export declare function grossFromNet(net: number, vatRatio: number): number;
export declare function applyDiscountToGross(baseGross: number, discount: Discount): number;
export declare function priceForArticleOnDate(article: Article, date: Date): PriceResult;
export declare function pricesForDate(articles: Article[], date: Date): PriceResult[];
