#!/usr/bin/env node
import { pricesForDate } from './calculator';
import { sampleArticles } from './sampleData';
import { loadArticlesFromJSON, savePricesToJSON } from './dataIO';

function parseArgs() {
  // Usage: node cli.js [YYYY-MM-DD] [--data path] [--out path]
  const args = process.argv.slice(2);
  let dateArg: string | undefined;
  let dataPath: string | undefined;
  let outPath: string | undefined;
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--data' || a === '-d') {
      dataPath = args[i + 1];
      i++;
    } else if (a === '--out' || a === '-o') {
      outPath = args[i + 1];
      i++;
    } else if (!dateArg) {
      dateArg = a;
    }
  }
  return { dateArg, dataPath, outPath };
}

function parseDateOrToday(raw?: string): Date {
  if (!raw) return new Date();
  const [y, m, d] = raw.split('-').map((s) => Number(s));
  return new Date(Date.UTC(y, m - 1, d));
}

async function main() {
  const { dateArg, dataPath, outPath } = parseArgs();
  const date = parseDateOrToday(dateArg);

  let articles = sampleArticles;
  if (dataPath) {
    try {
      articles = loadArticlesFromJSON(dataPath);
      console.log(`Loaded ${articles.length} articles from ${dataPath}`);
    } catch (err: any) {
      console.error('Failed to load articles:', err.message);
      process.exit(2);
    }
  }

  const results = pricesForDate(articles, date);

  console.log(`Prices for ${date.toISOString().slice(0, 10)}:`);
  for (const r of results) {
    console.log(`- ${r.articleName}: ${r.grossPrice.toFixed(2)} (appliedDiscount: ${r.appliedDiscount ? r.appliedDiscount.id : 'none'})`);
  }

  if (outPath) {
    try {
      savePricesToJSON(outPath, results);
      console.log(`Saved results to ${outPath}`);
    } catch (err: any) {
      console.error('Failed to save results:', err.message);
      process.exit(3);
    }
  }
}

if (require.main === module) main();
