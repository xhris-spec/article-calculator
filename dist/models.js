"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseDate = parseDate;
exports.isDateInRange = isDateInRange;
function parseDate(dateStr) {
    // Interpret dateStr as yyyy-mm-dd local date
    const [y, m, d] = dateStr.split('-').map((s) => Number(s));
    return new Date(Date.UTC(y, m - 1, d));
}
function isDateInRange(target, startISO, endISO) {
    const start = parseDate(startISO).getTime();
    const end = parseDate(endISO).getTime();
    const t = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth(), target.getUTCDate())).getTime();
    return t >= start && t <= end;
}
