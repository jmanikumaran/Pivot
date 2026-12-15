import { useEffect, useRef } from 'react';
import { PivotDesigner } from '@mdgs/pivotjet';

// Create once, update with setDataset(), destroy on unmount.
export function Pivot({ dataset, spec, onChange }) {
  const host = useRef(null);
  const pivot = useRef(null);
  const cb = useRef(onChange);
  cb.current = onChange;

  useEffect(() => {
    pivot.current = new PivotDesigner(host.current, { dataset, spec });
    const off = pivot.current.on('change', (s) => cb.current && cb.current(s));
    return () => { off(); pivot.current.destroy(); pivot.current = null; };
  }, []);
  useEffect(() => { if (pivot.current && dataset) pivot.current.setDataset(dataset); }, [dataset]);

  return <div ref={host} style={{ height: '100%' }} />;
}
