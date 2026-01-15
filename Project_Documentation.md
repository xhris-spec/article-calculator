# Shop Price Calculator - Project Documentation

## Overview
This project implements a software solution for calculating prices of articles in a shop, considering time-based discounts. It is developed in TypeScript and can be compiled and executed in any environment supporting Node.js.

## Business Requirements
- **Article Structure**: Each article must have at least:
  - Name (string)
  - Slogan (optional string)
  - Net Price (number, cost basis)
  - Sales Price (number, regular gross price, calculated as netPrice * (1 + vatRatio))
  - VAT Ratio (number, e.g., 0.19 for 19%)
- **Discounts**: 
  - Time-limited (startDate and endDate in YYYY-MM-DD format)
  - Types: percentage (e.g., 0.10 for 10% off) or absolute (fixed amount off)
  - Only one discount applies at a time per article (the one yielding the lowest customer price)
  - Discounted price must never be lower than netPrice to prevent loss
- **Functionality**:
  - Store unlimited articles
  - Output prices for all articles on a specific date
  - Example: Prices for Monday, March 15, 2021

## Project Structure

```
shop-price-calculator/
├── src/
│   ├── models.ts          # Data types: Article, Discount, interfaces
│   ├── calculator.ts      # Core business logic: price calculations, discount application
│   ├── cli.ts             # Command-line interface for running calculations
│   ├── sampleData.ts      # Sample articles with discounts for testing
│   └── dataIO.ts          # JSON import/export functionality
├── test/
│   ├── calculator.test.ts # Unit tests for price logic
│   └── dataio.test.ts     # Tests for JSON loading
├── sample-data.json       # Sample data in JSON format
├── package.json           # NPM dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── jest.config.js         # Jest testing configuration
├── README.md              # Quick start guide
└── Project_Documentation.md # This detailed documentation
```

## Business Logic Details

### Price Calculation Flow
1. **Base Price**: Use article.salesPrice (gross price including VAT)
2. **Discount Application**:
   - Find all active discounts for the given date
   - Select the discount that results in the lowest customer price
   - Record the selected discount as applied
   - If the discounted price < netPrice, set final price to netPrice
3. **Loss Prevention**:
   - Ensure final price ≥ netPrice by clamping if necessary
4. **Output**: Gross price shown to customer, with applied discount info

### Discount Rules
- **Active Discounts**: startDate ≤ targetDate ≤ endDate
- **Selection**: Among active discounts, pick the one with lowest discounted price (recorded even if price is clamped to prevent loss)
- **Floor Price**: Never below netPrice
- **No Overlap Issues**: Only one discount per article at a time

### Data Validation
- Articles: Required fields validated on load
- Sales Price: Must be ≥ netPrice * (1 + vatRatio)
- Dates: Parsed as YYYY-MM-DD (UTC day boundaries)

## Technical Implementation

### Technologies Used
- **Language**: TypeScript (compiled to JavaScript)
- **Runtime**: Node.js 16+
- **Testing**: Jest
- **Build**: TypeScript compiler
- **Package Manager**: NPM

### Key Classes/Functions
- `Article`: Interface for article data
- `Discount`: Interface for discount data
- `priceForArticleOnDate(article, date)`: Calculate price for one article
- `pricesForDate(articles, date)`: Calculate for all articles
- `loadArticlesFromJSON(path)`: Load articles from JSON file
- `savePricesToJSON(path, results)`: Export results to JSON

### Assumptions
- Dates are in YYYY-MM-DD format, treated as UTC days
- Currency is implied (no specific currency handling)
- VAT is applied to net price to get sales price
- Discounts apply to sales price (gross)
- No concurrent discounts per article

## Environment Setup

### Prerequisites
- Node.js version 16 or higher
- NPM (comes with Node.js)

### Installation
```bash
npm install
```

### Build
```bash
npm run build
```

### Run
```bash
# Development (with ts-node)
npm run dev -- 2021-03-15

# Production (compiled)
npm run build
npm start -- 2021-03-15

# With custom data
npm run dev -- 2021-03-15 --data sample-data.json --out results.json
```

### Test
```bash
npm test
```

## Usage Examples

### Command Line
```bash
# Basic usage
npm run dev -- 2021-03-15

# Load from JSON
npm run dev -- 2021-03-15 --data my-articles.json

# Export results
npm run dev -- 2021-03-15 --out prices-2021-03-15.json
```

### Sample Output
```
Prices for 2021-03-15:
- Coffee Beans 1kg: 9.52 (appliedDiscount: d1)
- Tea Pack: 5.35 (appliedDiscount: none)
```

## Testing Strategy
- Unit tests for price calculations
- Edge cases: no discounts, single/multiple discounts, floor clamping
- JSON loading validation
- Coverage of business rules

## Links and References
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Node.js](https://nodejs.org/)
- [Jest Testing Framework](https://jestjs.io/)
- [NPM Package Manager](https://www.npmjs.com/)

## Contact
This project is delivered as per the client requirements. All source code, documentation, and build instructions are included in the provided zip archive.