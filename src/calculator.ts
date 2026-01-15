import { Article, Discount, isDateInRange } from './models';

export interface PriceResult {
  articleId: string;
  articleName: string;
  dateISO: string;
  grossPrice: number; // price shown to customer (includes VAT)
  salesPrice: number; // article.salesPrice
  appliedDiscount?: Discount | null;
}

export function grossFromNet(net: number, vatRatio: number) {
  return Number((net * (1 + vatRatio)).toFixed(2));
}

export function applyDiscountToGross(baseGross: number, discount: Discount): number {
  if (discount.type === 'percentage') {
    if (!discount.percentage) throw new Error('percentage missing');
    const val = baseGross * (1 - discount.percentage);
    return Number(val.toFixed(2));
  } else {
    if (!discount.amount && discount.amount !== 0) throw new Error('amount missing');
    const val = baseGross - discount.amount!;
    return Number(val.toFixed(2));
  }
}

export function priceForArticleOnDate(article: Article, date: Date): PriceResult {
  // Validate salesPrice >= netPrice * (1 + vatRatio) to prevent loss
  const minGross = Number((article.netPrice * (1 + article.vatRatio)).toFixed(2));
  if (article.salesPrice < minGross) {
    throw new Error(`Article ${article.id}: salesPrice ${article.salesPrice} is below minimum ${minGross}`);
  }

  const baseGross = article.salesPrice;

  // find applicable discounts
  const applicable = (article.discounts || []).filter((d) => isDateInRange(date, d.startDate, d.endDate));

  // if multiple, pick the one that produces the lowest customer price (best for customer)
  let bestDiscount: Discount | null = null;
  let bestPrice = baseGross;

  for (const d of applicable) {
    const candidate = applyDiscountToGross(baseGross, d);
    if (candidate < bestPrice) {
      bestPrice = candidate;
      bestDiscount = d;
    }
  }

  // Enforce business rule: discounted value should never be lower than the net price (no loss)
  // But record the attempted discount
  if (bestPrice < article.netPrice) {
    bestPrice = article.netPrice;
  }

  return {
    articleId: article.id,
    articleName: article.name,
    dateISO: date.toISOString().slice(0, 10),
    grossPrice: Number(bestPrice.toFixed(2)),
    salesPrice: article.salesPrice,
    appliedDiscount: bestDiscount
  };
}

export function pricesForDate(articles: Article[], date: Date) {
  return articles.map((a) => priceForArticleOnDate(a, date));
}