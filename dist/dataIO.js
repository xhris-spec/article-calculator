"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadArticlesFromJSON = loadArticlesFromJSON;
exports.savePricesToJSON = savePricesToJSON;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
function loadArticlesFromJSON(filePath) {
    const abs = path_1.default.isAbsolute(filePath) ? filePath : path_1.default.join(process.cwd(), filePath);
    const raw = fs_1.default.readFileSync(abs, 'utf8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed))
        throw new Error('Invalid articles file: expected array');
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
    return parsed;
}
function savePricesToJSON(filePath, results) {
    const abs = path_1.default.isAbsolute(filePath) ? filePath : path_1.default.join(process.cwd(), filePath);
    fs_1.default.writeFileSync(abs, JSON.stringify(results, null, 2), 'utf8');
}
