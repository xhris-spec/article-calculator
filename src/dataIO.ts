import fs from 'fs';
import path from 'path';
import { Article } from './models';
import { PriceResult } from './calculator';

export function loadArticlesFromJSON(filePath: string): Article[] {
  const abs = path.isAbsolute(filePath) ? filePath : path.join(process.cwd(), filePath);
  const raw = fs.readFileSync(abs, 'utf8');
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed)) throw new Error('Invalid articles file: expected array');
  // Minimal validation
  for (const a of parsed) {
    if (typeof a.id !== 'string' || typeof a.name !== 'string' || typeof a.netPrice !== 'number' || typeof a.vatRatio !== 'number' || typeof a.salesPrice !== 'number') {
      throw new Error('Invalid article entry in JSON');
    }
    // Validate salesPrice >= netPrice * (1 + vatRatio)
    const minGross = Number((a.netPrice * (1 + a.vatRatio)).toFixed(2));
    if (a.salesPrice < minGross) {
      throw new Error(`Article ${a.id}: salesPrice ${a.salesPrice} is below minimum ${minGross}`);
    }
  }
  return parsed as Article[];
}

export function savePricesToJSON(filePath: string, results: PriceResult[]) {
  const abs = path.isAbsolute(filePath) ? filePath : path.join(process.cwd(), filePath);
  fs.writeFileSync(abs, JSON.stringify(results, null, 2), 'utf8');
}
