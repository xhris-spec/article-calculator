import { priceForArticleOnDate, grossFromNet } from '../src/calculator';
import { Article } from '../src/models';

describe('Price calculations', () => {
  test('no discount -> gross from net or salesPrice', () => {
    const a: Article = { id: 't1', name: 'X', netPrice: 10, vatRatio: 0.2, salesPrice: 12 };
    const res = priceForArticleOnDate(a, new Date('2021-03-15'));
    expect(res.grossPrice).toBe(12);
  });

  test('percentage discount applies', () => {
    const a: Article = {
      id: 't2',
      name: 'Y',
      netPrice: 10,
      vatRatio: 0.2,
      salesPrice: 12,
      discounts: [{ id: 'test_percentage_50', type: 'percentage', percentage: 0.5, startDate: '2021-03-01', endDate: '2021-03-31' }]
    };
    const res = priceForArticleOnDate(a, new Date('2021-03-15'));
    // base gross = 12, 50% discount -> 6 < netPrice 10, so price floored to 10, but discount recorded
    expect(res.grossPrice).toBe(10);
    expect(res.appliedDiscount?.id).toBe('test_percentage_50');
  });

  test('absolute discount limited by floor', () => {
    const a: Article = {
      id: 't3',
      name: 'Z',
      netPrice: 8,
      vatRatio: 0.2,
      salesPrice: 9.6,
      discounts: [{ id: 'a1', type: 'absolute', amount: 10, startDate: '2021-03-01', endDate: '2021-03-31' }]
    };
    const res = priceForArticleOnDate(a, new Date('2021-03-15'));
    // base gross = 9.6, absolute 10 -> -0.4 < netPrice 8, so price floored to 8, but discount recorded
    expect(res.grossPrice).toBe(8);
    expect(res.appliedDiscount?.id).toBe('a1');
  });

  test('choose best discount when multiple active', () => {
    const a: Article = {
      id: 't4',
      name: 'W',
      netPrice: 5,
      vatRatio: 0.2,
      salesPrice: 6,
      discounts: [
        { id: 'test_percentage_10', type: 'percentage', percentage: 0.1, startDate: '2021-03-01', endDate: '2021-03-31' },
        { id: 'test_absolute_0_5', type: 'absolute', amount: 0.5, startDate: '2021-03-01', endDate: '2021-03-31' }
      ]
    };
    const res = priceForArticleOnDate(a, new Date('2021-03-15'));
    // baseGross = 6.0; percentage 10% -> 5.4, absolute 0.5 -> 5.5, pick percentage 5.4 > netPrice 5, so apply
    expect(res.grossPrice).toBeCloseTo(5.4, 2);
    // discount applied is the one that gives lowest price
    expect(res.appliedDiscount?.id).toBe('test_percentage_10');
  });
});
