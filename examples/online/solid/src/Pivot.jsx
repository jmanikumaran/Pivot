import { createEffect, onCleanup, onMount } from 'solid-js';
import { PivotDesigner } from '@mdgs/pivotjet';

export function Pivot(props) {
  let host;
  let pivot;
  onMount(() => {
    pivot = new PivotDesigner(host, { dataset: props.dataset, spec: props.spec });
    const off = pivot.on('change', (s) => props.onChange?.(s));
    onCleanup(() => { off(); pivot.destroy(); });
  });
  createEffect(() => { const ds = props.dataset; if (pivot && ds) pivot.setDataset(ds); });
  return <div ref={host} style="height: 100%" />;
}
