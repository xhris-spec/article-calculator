# Shop Price Calculator ✅

A small TypeScript program that calculates prices for articles with time-based discounts.

## What it does 💡
- Stores articles with `name`, `slogan`, `netPrice`, `vatRatio` and optional `salesPrice` and `discounts`.
- Discounts are time-limited and can be `percentage` or `absolute`.
- Applies at most one discount (the one that produces the lowest customer price, recorded even if price is clamped to prevent loss).
- Ensures discounted price never causes a loss: final gross price will not be lower than `netPrice`.

## How to build / run 🔧
Requirements: Node.js 16+ recommended.

Install dependencies:

```
npm install
```

Run in development (directly with ts-node):

```
npm run dev -- 2021-03-15
```

Build and run compiled code:

```
npm run build
npm start -- 2021-03-15
```

Run tests:

```
npm test
```

## Notes
- Dates are parsed as `YYYY-MM-DD` (UTC day). Sample data is in `src/sampleData.ts` and can be extended.
- The implementation favors clear business rules and test coverage for key cases.
