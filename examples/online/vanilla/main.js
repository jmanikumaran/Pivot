import { Dataset, PivotDesigner } from '@mdgs/pivotjet';
import { FIELDS, SPEC, makeRows } from './data.js';

// 200,000 made-up sales rows. Replace makeRows() with rows from your own API (or load a CSV).
const t0 = performance.now();
const dataset = Dataset.fromRows(makeRows(200000), FIELDS);
document.getElementById('status').textContent =
  `${dataset.rowCount.toLocaleString()} rows loaded in ${Math.round(performance.now() - t0)} ms. Drag fields into Rows, Columns and Values.`;

new PivotDesigner('#app', { dataset, spec: SPEC });
