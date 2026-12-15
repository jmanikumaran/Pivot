'use client';   // the designer touches the DOM, so it lives in a client component

import { useEffect, useRef, useState } from 'react';
import { Dataset, PivotDesigner } from '@mdgs/pivotjet';
import { FIELDS, SPEC, makeRows } from '../data.js';

export default function PivotPage() {
  const host = useRef(null);
  // The Dataset is built in the browser only (not during server rendering) and stays outside React state objects.
  const [dataset, setDataset] = useState(null);
  // Replace makeRows() with rows from your own API.
  useEffect(() => { setDataset(Dataset.fromRows(makeRows(200000), FIELDS)); }, []);

  useEffect(() => {                                   // create once the data exists; the cleanup destroys (StrictMode-safe)
    if (!dataset) return;
    const pivot = new PivotDesigner(host.current, { dataset, spec: SPEC });
    return () => pivot.destroy();
  }, [dataset]);

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '8px 12px', background: '#0f172a', color: '#fff' }}>
        <b>pivotjet</b> - {dataset ? `${dataset.rowCount.toLocaleString('en-US')} rows. Drag fields into Rows, Columns and Values.` : 'Generating rows...'}
      </div>
      <div ref={host} style={{ flex: 1, minHeight: 0, padding: 8 }} />
    </div>
  );
}
