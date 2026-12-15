<script>
  import { onMount } from 'svelte';
  import { PivotDesigner } from '@mdgs/pivotjet';

  let { dataset, spec, onchange } = $props();
  let host;
  let pivot;

  onMount(() => {                       // browser only, so SvelteKit SSR is fine too
    pivot = new PivotDesigner(host, { dataset, spec });
    const off = pivot.on('change', (s) => onchange?.(s));
    return () => { off(); pivot.destroy(); };
  });
  $effect(() => { if (pivot && dataset) pivot.setDataset(dataset); });
</script>

<div bind:this={host} style="height: 100%"></div>
