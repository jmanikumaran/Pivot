import { useMemo, useState } from 'react';
import { Dataset } from '@mdgs/pivotjet';
import { Pivot } from './Pivot.jsx';
import { FIELDS, SPEC, makeRows } from '../data.js';

export default function App() {
  // Replace makeRows() with rows from your own API. The Dataset stays outside React state.
  const dataset = useMemo(() => Dataset.fromRows(makeRows(200000), FIELDS), []);
  const [layout, setLayout] = useState(SPEC);
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '8px 12px', background: '#0f172a', color: '#fff' }}>
        <b>pivotjet</b> - {dataset.rowCount.toLocaleString()} rows. Rows fields: {layout.rows.map((r) => r.field).join(' > ') || 'none'}
      </div>
      <div style={{ flex: 1, minHeight: 0, padding: 8 }}>
        <Pivot dataset={dataset} spec={SPEC} onChange={setLayout} />
      </div>
    </div>
  );
}
