"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sampleArticles = void 0;
exports.sampleArticles = [
    {
        id: 'a1',
        name: 'Coffee Beans 1kg',
        slogan: 'Fresh roasted',
        netPrice: 8.0,
        vatRatio: 0.19,
        salesPrice: 9.52,
        discounts: [
            { id: 'coffee_10_percent', type: 'percentage', percentage: 0.10, startDate: '2021-03-01', endDate: '2021-03-31' },
            { id: 'coffee_absolute_0_5', type: 'absolute', amount: 0.5, startDate: '2021-03-20', endDate: '2021-04-05' }
        ]
    },
    {
        id: 'a2',
        name: 'Tea Pack',
        slogan: 'Relax with tea',
        netPrice: 5.0,
        vatRatio: 0.07,
        salesPrice: 5.35,
        discounts: [
            { id: 'tea_absolute_1_5', type: 'absolute', amount: 1.5, startDate: '2021-03-15', endDate: '2021-03-20' },
            { id: 'tea_5_percent', type: 'percentage', percentage: 0.05, startDate: '2021-03-10', endDate: '2021-03-25' }
        ]
    },
    {
        id: 'a3',
        name: 'Espresso 250g',
        slogan: 'Intense flavour',
        netPrice: 4.5,
        vatRatio: 0.19,
        salesPrice: 6.0,
        discounts: [
            { id: 'espresso_10_percent', type: 'percentage', percentage: 0.10, startDate: '2021-03-10', endDate: '2021-03-20' }
        ]
    },
    {
        id: 'a4',
        name: 'Organic Honey',
        slogan: 'Pure and natural',
        netPrice: 7.0,
        vatRatio: 0.07,
        salesPrice: 7.49,
        discounts: [
            { id: 'honey_absolute_1', type: 'absolute', amount: 1.0, startDate: '2021-03-01', endDate: '2021-03-31' },
            { id: 'honey_15_percent_mid', type: 'percentage', percentage: 0.15, startDate: '2021-03-15', endDate: '2021-03-18' }
        ]
    },
    {
        id: 'a5',
        name: 'Green Tea 50bags',
        slogan: 'Daily relax',
        netPrice: 3.5,
        vatRatio: 0.07,
        salesPrice: 3.75
    },
    {
        id: 'a6',
        name: 'Chocolate Bar',
        slogan: 'Sweet delight',
        netPrice: 1.2,
        vatRatio: 0.19,
        salesPrice: 1.6,
        discounts: [
            { id: 'chocolate_absolute_0_3', type: 'absolute', amount: 0.3, startDate: '2021-03-05', endDate: '2021-03-25' }
        ]
    },
    {
        id: 'a7',
        name: 'Olive Oil 500ml',
        slogan: 'Extra virgin',
        netPrice: 10.0,
        vatRatio: 0.19,
        salesPrice: 11.9,
        discounts: [
            { id: 'olive_oil_20_percent', type: 'percentage', percentage: 0.20, startDate: '2021-03-20', endDate: '2021-03-22' }
        ]
    },
    {
        id: 'a8',
        name: 'Aged Cheese 200g',
        slogan: 'Sharp taste',
        netPrice: 4.0,
        vatRatio: 0.07,
        salesPrice: 4.28,
        discounts: [
            // absolute discount that would bring price below net-floor if not clamped
            { id: 'cheese_absolute_2', type: 'absolute', amount: 2.0, startDate: '2021-03-01', endDate: '2021-03-31' }
        ]
    },
    {
        id: 'a9',
        name: 'Bread Loaf',
        slogan: 'Baked fresh daily',
        netPrice: 0.5,
        vatRatio: 0.07,
        salesPrice: 0.54
    },
    {
        id: 'a10',
        name: 'Milk 1L',
        slogan: 'Organic',
        netPrice: 0.8,
        vatRatio: 0.07,
        salesPrice: 0.86,
        discounts: [
            { id: 'milk_10_percent', type: 'percentage', percentage: 0.10, startDate: '2020-12-01', endDate: '2022-12-31' }
        ]
    },
    {
        id: 'a11',
        name: 'Cereal Box',
        slogan: 'High fiber',
        netPrice: 3.0,
        vatRatio: 0.19,
        salesPrice: 3.57,
        discounts: [
            { id: 'cereal_10_percent', type: 'percentage', percentage: 0.10, startDate: '2021-03-10', endDate: '2021-03-17' },
            { id: 'cereal_absolute_0_25_mid', type: 'absolute', amount: 0.25, startDate: '2021-03-12', endDate: '2021-03-15' }
        ]
    },
    {
        id: 'a12',
        name: 'Sparkling Water',
        slogan: 'Refreshing',
        netPrice: 0.3,
        vatRatio: 0.07,
        salesPrice: 0.32,
        discounts: [
            { id: 'water_absolute_0_25', type: 'absolute', amount: 0.25, startDate: '2021-03-15', endDate: '2021-03-16' }
        ]
    },
    {
        id: 'a13',
        name: 'Red Wine 750ml',
        slogan: 'Vintage selection',
        netPrice: 12.0,
        vatRatio: 0.19,
        salesPrice: 14.28,
        discounts: [
            { id: 'wine_25_percent_14', type: 'percentage', percentage: 0.25, startDate: '2021-03-14', endDate: '2021-03-14' }
        ]
    },
    {
        id: 'a14',
        name: 'Craft Beer 0.5L',
        slogan: 'Local brewery',
        netPrice: 1.0,
        vatRatio: 0.19,
        salesPrice: 1.8
    },
    {
        id: 'a15',
        name: 'Shampoo 300ml',
        slogan: 'Silky hair',
        netPrice: 4.5,
        vatRatio: 0.19,
        salesPrice: 5.36,
        discounts: [
            { id: 'shampoo_15_percent', type: 'percentage', percentage: 0.15, startDate: '2021-03-01', endDate: '2021-03-10' },
            { id: 'shampoo_absolute_0_5', type: 'absolute', amount: 0.5, startDate: '2021-03-05', endDate: '2021-03-20' }
        ]
    },
    {
        id: 'a16',
        name: 'Hand Soap',
        slogan: 'Gentle',
        netPrice: 0.5,
        vatRatio: 0.0,
        salesPrice: 0.5,
        discounts: [
            { id: 'soap_10_percent', type: 'percentage', percentage: 0.10, startDate: '2021-03-01', endDate: '2021-03-31' }
        ]
    },
    {
        id: 'a17',
        name: 'Laptop Charger',
        slogan: 'Fast charge',
        netPrice: 15.0,
        vatRatio: 0.19,
        salesPrice: 17.85,
        discounts: [
            { id: 'charger_absolute_2', type: 'absolute', amount: 2.0, startDate: '2021-03-18', endDate: '2021-03-25' }
        ]
    },
    {
        id: 'a18',
        name: 'Wireless Headphones',
        slogan: 'Noise cancelling',
        netPrice: 30.0,
        vatRatio: 0.19,
        salesPrice: 35.7,
        discounts: [
            { id: 'headphones_15_percent', type: 'percentage', percentage: 0.15, startDate: '2021-03-01', endDate: '2021-04-01' }
        ]
    },
    {
        id: 'a19',
        name: 'Gift Card 20',
        slogan: 'Give a gift',
        netPrice: 20.0,
        vatRatio: 0.0,
        salesPrice: 20.0
    },
    {
        id: 'a20',
        name: 'Seasonal Snack',
        slogan: 'Limited edition',
        netPrice: 2.0,
        vatRatio: 0.07,
        salesPrice: 2.14,
        discounts: [
            { id: 'snack_30_percent', type: 'percentage', percentage: 0.30, startDate: '2026-12-01', endDate: '2026-12-31' }
        ]
    }
];
