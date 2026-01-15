import { Article } from './models';
import { PriceResult } from './calculator';
export declare function loadArticlesFromJSON(filePath: string): Article[];
export declare function savePricesToJSON(filePath: string, results: PriceResult[]): void;
