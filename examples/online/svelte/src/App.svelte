<script>
  import { Dataset } from '@mdgs/pivotjet';
  import Pivot from './Pivot.svelte';
  import { FIELDS, SPEC, makeRows } from '../data.js';

  // $state.raw: no deep proxy around the Dataset. Replace makeRows() with rows from your own API.
  let dataset = $state.raw(Dataset.fromRows(makeRows(200000), FIELDS));
  let layout = $state.raw(SPEC);
</script>

<div style="height: 100%; display: flex; flex-direction: column">
  <div style="padding: 8px 12px; background: #0f172a; color: #fff">
    <b>pivotjet</b> - {dataset.rowCount.toLocaleString()} rows. Rows fields: {layout.rows.map((r) => r.field).join(' > ') || 'none'}
  </div>
  <div style="flex: 1; min-height: 0; padding: 8px">
    <Pivot {dataset} spec={SPEC} onchange={(s) => (layout = s)} />
  </div>
</div>
