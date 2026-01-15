import { loadArticlesFromJSON } from '../src/dataIO';
import path from 'path';

describe('data IO', () => {
  test('load sample-data.json', () => {
    const p = path.join(__dirname, '..', 'sample-data.json');
    const arr = loadArticlesFromJSON(p);
    expect(Array.isArray(arr)).toBe(true);
    expect(arr.length).toBeGreaterThanOrEqual(3);
    const ids = arr.map((a) => a.id);
    expect(ids).toEqual(expect.arrayContaining(['s1', 's2', 's3']));
  });
});
