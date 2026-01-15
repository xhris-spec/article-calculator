"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.grossFromNet = grossFromNet;
exports.applyDiscountToGross = applyDiscountToGross;
exports.priceForArticleOnDate = priceForArticleOnDate;
exports.pricesForDate = pricesForDate;
const models_1 = require("./models");
function grossFromNet(net, vatRatio) {
    return Number((net * (1 + vatRatio)).toFixed(2));
}
function applyDiscountToGross(baseGross, discount) {
    if (discount.type === 'percentage') {
        if (!discount.percentage)
            throw new Error('percentage missing');
        const val = baseGross * (1 - discount.percentage);
        return Number(val.toFixed(2));
    }
    else {
        if (!discount.amount && discount.amount !== 0)
            throw new Error('amount missing');
        const val = baseGross - discount.amount;
        return Number(val.toFixed(2));
    }
}
function priceForArticleOnDate(article, date) {
    // Validate salesPrice >= netPrice * (1 + vatRatio) to prevent loss
    const minGross = Number((article.netPrice * (1 + article.vatRatio)).toFixed(2));
    if (article.salesPrice < minGross) {
        throw new Error(`Article ${article.id}: salesPrice ${article.salesPrice} is below minimum ${minGross}`);
    }
    const baseGross = article.salesPrice;
    // find applicable discounts
    const applicable = (article.discounts || []).filter((d) => (0, models_1.isDateInRange)(date, d.startDate, d.endDate));
    // if multiple, pick the one that produces the lowest customer price (best for customer)
    let bestDiscount = null;
    let bestPrice = baseGross;
    for (const d of applicable) {
        const candidate = applyDiscountToGross(baseGross, d);
        if (candidate < bestPrice) {
            bestPrice = candidate;
            bestDiscount = d;
        }
    }
    // Enforce business rule: discounted value should never be lower than the net price (no loss)
    const lossThreshold = article.netPrice;
    if (bestPrice < lossThreshold) {
        // Don't apply discount if it would cause loss; set price to net price
        bestPrice = lossThreshold;
        bestDiscount = null;
    }
    return {
        articleId: article.id,
        articleName: article.name,
        dateISO: date.toISOString().slice(0, 10),
        grossPrice: Number(bestPrice.toFixed(2)),
        netPrice: article.netPrice,
        appliedDiscount: bestDiscount
    };
}
function pricesForDate(articles, date) {
    return articles.map((a) => priceForArticleOnDate(a, date));
}
