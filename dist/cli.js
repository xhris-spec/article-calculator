#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const calculator_1 = require("./calculator");
const sampleData_1 = require("./sampleData");
const dataIO_1 = require("./dataIO");
function parseArgs() {
    // Usage: node cli.js [YYYY-MM-DD] [--data path] [--out path]
    const args = process.argv.slice(2);
    let dateArg;
    let dataPath;
    let outPath;
    for (let i = 0; i < args.length; i++) {
        const a = args[i];
        if (a === '--data' || a === '-d') {
            dataPath = args[i + 1];
            i++;
        }
        else if (a === '--out' || a === '-o') {
            outPath = args[i + 1];
            i++;
        }
        else if (!dateArg) {
            dateArg = a;
        }
    }
    return { dateArg, dataPath, outPath };
}
function parseDateOrToday(raw) {
    if (!raw)
        return new Date();
    const [y, m, d] = raw.split('-').map((s) => Number(s));
    return new Date(Date.UTC(y, m - 1, d));
}
async function main() {
    const { dateArg, dataPath, outPath } = parseArgs();
    const date = parseDateOrToday(dateArg);
    let articles = sampleData_1.sampleArticles;
    if (dataPath) {
        try {
            articles = (0, dataIO_1.loadArticlesFromJSON)(dataPath);
            console.log(`Loaded ${articles.length} articles from ${dataPath}`);
        }
        catch (err) {
            console.error('Failed to load articles:', err.message);
            process.exit(2);
        }
    }
    const results = (0, calculator_1.pricesForDate)(articles, date);
    console.log(`Prices for ${date.toISOString().slice(0, 10)}:`);
    for (const r of results) {
        console.log(`- ${r.articleName}: ${r.grossPrice.toFixed(2)} (appliedDiscount: ${r.appliedDiscount ? r.appliedDiscount.id : 'none'})`);
    }
    if (outPath) {
        try {
            (0, dataIO_1.savePricesToJSON)(outPath, results);
            console.log(`Saved results to ${outPath}`);
        }
        catch (err) {
            console.error('Failed to save results:', err.message);
            process.exit(3);
        }
    }
}
if (require.main === module)
    main();
