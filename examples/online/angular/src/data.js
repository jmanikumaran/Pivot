// Sample sales rows (made-up numbers, generated in the browser). Replace with rows from your own API.
export const FIELDS = [
  'Region', 'Category', 'Product', 'Channel',
  { name: 'Date', type: 'date' },
  { name: 'Revenue', role: 'measure' },
  { name: 'Units', role: 'measure' },
];

export const SPEC = {
  rows: [{ field: 'Region' }, { field: 'Category' }],
  cols: [{ field: 'Date', bucket: 'year' }],
  values: [{ field: 'Revenue', agg: 'sum', format: 'compact' }, { field: 'Units', agg: 'sum' }],
};

export function makeRows(n = 200000) {
  let s = 12345;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const regions = ['North', 'South', 'East', 'West', 'Central'];
  const channels = ['Web', 'Store', 'Partner'];
  const cats = { Hardware: ['Laptop', 'Phone', 'Tablet', 'Monitor'], Software: ['Suite', 'Backup', 'Security'], Services: ['Support', 'Training', 'Consulting'] };
  const catNames = Object.keys(cats);
  const rows = new Array(n);
  for (let i = 0; i < n; i++) {
    const category = pick(catNames);
    const month = 1 + Math.floor(rnd() * 12), day = 1 + Math.floor(rnd() * 28), year = 2023 + Math.floor(rnd() * 3);
    const units = 1 + Math.floor(rnd() * 20);
    rows[i] = {
      Region: pick(regions), Category: category, Product: pick(cats[category]), Channel: pick(channels),
      Date: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
      Revenue: Math.round(units * (20 + rnd() * 480)), Units: units,
    };
  }
  return rows;
}
