# pivotjet

[![npm version](https://img.shields.io/npm/v/@mdgs/pivotjet.svg)](https://www.npmjs.com/package/@mdgs/pivotjet) [![npm downloads](https://img.shields.io/npm/dm/@mdgs/pivotjet.svg)](https://www.npmjs.com/package/@mdgs/pivotjet) [![license: MIT](https://img.shields.io/npm/l/@mdgs/pivotjet.svg)](https://opensource.org/licenses/MIT) ![types included](https://img.shields.io/badge/types-included-blue.svg) ![zero dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)

**[Live demo](https://jmanikumaran.github.io/Pivot/)**: generate 100k to 10M rows and try the designer in your browser. **[Try it online (StackBlitz)](#try-it-online)** in React, Vue, Angular, Svelte, Solid or plain JavaScript.

A pivot table **engine, viewer and designer** built for large data. Ingests and pivots **10 million+ records in the browser or Node**, with zero dependencies and no framework lock-in.

- **Engine** (`@mdgs/pivotjet/core`): columnar, dictionary-encoded store + single-pass aggregation. DOM-free: use it in Node, workers, SSR.
- **Viewer**: virtualized grid (only visible cells are in the DOM), expand/collapse, subtotals, grand totals, sort by value, drill-through, **charts**, **CSV / Excel / PDF export**, light/dark.
- **Designer**: drag & drop field list, rows / columns / values / filters, aggregate & format pickers (incl. distinct count and median), date grouping, value filters, **calculated fields**, **saved layouts**, table/chart toggle.
- **Scale**: 10 M+ rows in memory; unlimited rows via **streaming** or a built-in **server** (`pivotjet serve`).
- Works from **vanilla JS, React, Vue, Angular, Svelte**, or a plain `<script>` tag (custom elements included). Types included.

## Is pivotjet right for you?

**Use it when** you need an interactive pivot table over a lot of data (millions of rows) without a backend, or you want one engine that runs the same in the browser, Node, a worker and a server; when you need a drag-and-drop designer end users can use, with Excel / PDF / CSV export, charts and saved layouts; or when you want zero runtime dependencies and no framework lock-in (React, Vue, Angular, Svelte, web components or a plain script tag).

**Look elsewhere when** you need a full spreadsheet (formulas across arbitrary cells, cell editing), an OLAP/MDX server with cube modelling, or a ready-made BI dashboard product. pivotjet is a pivot component and engine you embed, not a BI suite.

| | pivotjet |
|---|---|
| Scale | 10 M+ rows in memory; unbounded via streaming or the built-in server (see [benchmarks](#how-it-handles-10-million-rows)) |
| Runtime | browser, Node 18+, workers; DOM-free core |
| Dependencies | none |
| UI | virtualized viewer, drag-and-drop designer, charts, conditional formats |
| Export | Excel, PDF (custom fonts), CSV, HTML, portable report files |
| Frameworks | any: React, Vue, Angular, Svelte, Solid, web components ([samples](#framework-integration)) |
| Types | TypeScript definitions included |

Try it locally in a minute: `npm run demo` (generate 100k to 10M rows and use the designer).

## Screenshots

**Designer.** Drag fields onto the filter, column, row and value zones. Shown on 1,000,000 rows: the field list on the left, the virtualized grid below.

![The pivotjet designer with field list, drop zones and grid](https://cdn.jsdelivr.net/npm/@mdgs/pivotjet/docs/images/designer.png)

**Configure fields.** The **Fields** button opens a dialog to pick fields and arrange Columns, Rows and Values, with an aggregate picker per value.

![The Configure Pivot fields dialog](https://cdn.jsdelivr.net/npm/@mdgs/pivotjet/docs/images/configure-fields.png)

**Cell formats.** Rules (threshold highlights, subtotal styling, number formats) stack top to bottom; right-click any cell to format just that cell.

![Conditional cell formats on a pivot](https://cdn.jsdelivr.net/npm/@mdgs/pivotjet/docs/images/cell-formats.png)

**10 million rows.** 10,000,000 rows loaded in the browser (about 320 MB, 8 s on the test machine); this pivot recomputes in 0.37 s.

![The designer on 10,000,000 rows](https://cdn.jsdelivr.net/npm/@mdgs/pivotjet/docs/images/large-dataset.png)

**Charts.** Any pivot as a chart (column, bar, line, area, pie, donut) from the same spec.

![A pivot shown as a column chart](https://cdn.jsdelivr.net/npm/@mdgs/pivotjet/docs/images/chart.png)

## Install

```bash
npm install @mdgs/pivotjet
```

### Try it online

Nothing to install: the examples open in StackBlitz and run the published package on 200,000 made-up rows. pivotjet has no framework dependency, so it has no framework version of its own to satisfy. **Minimum version** is what the recipe code needs (taken from the framework features it uses); **Tested with** is the version the online example was run on. Versions below the minimum were not tried.

| Framework | Minimum version | Tested with | Try it online |
| --- | --- | --- | --- |
| Plain JavaScript / script tag | any browser with ES modules | any modern browser | [Open in StackBlitz](https://stackblitz.com/github/jmanikumaran/Pivot/tree/main/examples/online/vanilla?file=main.js) |
| React | 16.8 (hooks) | 19.3 | [Open in StackBlitz](https://stackblitz.com/github/jmanikumaran/Pivot/tree/main/examples/online/react?file=src/Pivot.jsx) |
| Next.js | 13.4 (App Router, client component) | 16.5 | [Open in StackBlitz](https://stackblitz.com/github/jmanikumaran/Pivot/tree/main/examples/online/nextjs?file=app/PivotPage.jsx) |
| Vue 3 | 3.2 (`<script setup>`) | 3.5 | [Open in StackBlitz](https://stackblitz.com/github/jmanikumaran/Pivot/tree/main/examples/online/vue?file=src/Pivot.vue) |
| Angular | 15 (standalone components) | 22 (needs TypeScript 6.0) | [Open in StackBlitz](https://stackblitz.com/github/jmanikumaran/Pivot/tree/main/examples/online/angular?file=src/app/pivot.component.ts) |
| Svelte | 5 (the recipe uses runes; a Svelte 4 variant is in the notes) | 5.61 | [Open in StackBlitz](https://stackblitz.com/github/jmanikumaran/Pivot/tree/main/examples/online/svelte?file=src/Pivot.svelte) |
| SolidJS | 1.7 (`vite-plugin-solid` needs 1.x) | 1.9 (Solid 2 not tried) | [Open in StackBlitz](https://stackblitz.com/github/jmanikumaran/Pivot/tree/main/examples/online/solid?file=src/Pivot.jsx) |
| Web components (Lit, Qwik, Astro, any) | a browser with custom elements | any modern browser | [Open in StackBlitz](https://stackblitz.com/github/jmanikumaran/Pivot/tree/main/examples/online/web-components?file=main.js) |

**Browsers:** the code is compiled to ES2020 (Chrome and Edge 80, Firefox 74, Safari 13.1 or newer); the runtime features it uses beyond syntax were not tested on old browsers. **Node:** 18 or newer.

**Browsers:** the code is compiled to ES2020 (Chrome and Edge 80, Firefox 74, Safari 13.1 or newer); the runtime features it uses beyond syntax were not tested on old browsers. **Node:** 18 or newer.

## Quick start (ESM)

```js
import { Dataset, PivotDesigner } from '@mdgs/pivotjet';

const ds = Dataset.fromRows(rows, [
  'Region', 'Product',
  { name: 'Date', type: 'date' },
  { name: 'Revenue', role: 'measure' },
]);

new PivotDesigner('#app', {
  dataset: ds,
  spec: {
    rows:   [{ field: 'Region' }, { field: 'Product' }],
    cols:   [{ field: 'Date', bucket: 'year' }],
    values: [{ field: 'Revenue', agg: 'sum', format: 'compact' }],
  },
});
```

Viewer only (no designer panel):

```js
import { PivotViewer } from '@mdgs/pivotjet';
const viewer = new PivotViewer('#app', { dataset: ds, spec });
viewer.on('cellclick', (e) => console.log(e.row, e.col, e.value));
await viewer.setSpec(newSpec);
```

Headless (Node / worker / server):

```js
import { Dataset, computePivot } from '@mdgs/pivotjet/core';
const result = await computePivot(ds, spec);
const east = result.rowRoot.children.find((n) => n.label === 'East');
result.get(east, result.colRoot, 0);   // East total, value #0
result.get(result.rowRoot, result.colRoot, 0); // grand total
console.log(result.toCSV());
```

CommonJS: `const { Dataset } = require('@mdgs/pivotjet')`.

**Designer layout.** The **Columns** and **Rows** drop zones sit in the grid's top-left corner: column fields are listed beside the column headers (one per header level) and row fields in the line under them. Drag fields in from the list, drag chips to reorder or move them between zones, `×` removes. **Filters** and **Values** stay in a slim strip above the grid. In Chart view (no grid) all four zones return to the strip. `new PivotDesigner(el, { fieldZones: 'top' })` keeps the older all-in-a-strip layout.

**Configure dialogs.** **⚙ Fields** opens "Configure Pivot fields": the field list (search, select all, a checkbox per field, formula fields in their own group) beside **Columns**, **Rows** and **Values** panes. Ticking a number adds it to Values (Sum), ticking anything else adds it to Rows; drag items between panes, click one and use ▲ ▼ to reorder, pick the aggregate per value, and **Add Formula Field** creates a calculated field. Nothing changes until **Apply** (Cancel / Esc discards). **⏷ Filters** opens the same dialog for the filter fields. Open them from code with `designer.openConfigDialog('fields' | 'filters')`. The ⛶ button toggles full screen.

### Script tag / any framework (web components)

```html
<script src="https://unpkg.com/@mdgs/pivotjet"></script>
<pivotjet-designer id="p" style="height:560px"></pivotjet-designer>
<script>
  const el = document.getElementById('p');
  el.data = PivotJet.Dataset.fromRows(rows);
  el.spec = { rows: [{ field: 'Region' }], values: [{ field: 'Sales' }] };
  el.addEventListener('change', (e) => save(e.detail));
</script>
```

`<pivotjet-viewer>` is the read-only version. Per-framework samples (React, Next.js, Vue, Nuxt, Angular, Svelte, Solid, Astro, plain JS) are in [Framework integration](#framework-integration). With the web components: React `<pivotjet-designer ref={r => r && (r.data = ds)} />`, Vue `<pivotjet-designer :data.prop="ds" :spec.prop="spec" />`, Angular `CUSTOM_ELEMENTS_SCHEMA`; `import '@mdgs/pivotjet/elements'` registers them in bundler setups.

## Framework integration

pivotjet has no framework dependency. Every sample below follows the same three rules:

1. **Create** the designer/viewer once the host element exists (mounted / `useEffect` / `ngAfterViewInit`).
2. **Update** it with `setDataset()` / `setSpec()` when your props change.
3. **Destroy** it on unmount (`destroy()` removes listeners, workers and DOM).

`import '@mdgs/pivotjet'` is safe to import on the server (no DOM access at import time); only *construct* the designer in the browser. Use `PivotViewer` instead of `PivotDesigner` for a read-only grid; both take `{ dataset, spec, theme }` and emit `change` / `compute-end` / `cellclick`. The data source can be an in-memory `Dataset`, a `StreamSource`, or a `RemoteDataset` from your server (`await RemoteDataset.connect('https://host', 'sales', { token })`).

> **Keep the dataset out of reactive proxies.** A `Dataset` holds large typed arrays; Vue (`ref`, `reactive`), Svelte 5 (`$state`) and Solid stores wrap objects in deep proxies, which makes every aggregation slow. Hold it in `shallowRef` / `markRaw` (Vue), `$state.raw` (Svelte) or a plain variable / signal (Solid), as the samples do. React and Angular do not proxy.

### React

```jsx
// Pivot.jsx
import { useEffect, useRef } from 'react';
import { PivotDesigner } from '@mdgs/pivotjet';

export function Pivot({ dataset, spec, onChange, height = 600 }) {
  const host = useRef(null);
  const pivot = useRef(null);
  const cb = useRef(onChange);
  cb.current = onChange;

  useEffect(() => {                                   // create once (StrictMode-safe: cleanup destroys)
    pivot.current = new PivotDesigner(host.current, { dataset, spec });
    const off = pivot.current.on('change', (s) => cb.current && cb.current(s));
    return () => { off(); pivot.current.destroy(); pivot.current = null; };
  }, []);
  useEffect(() => { if (pivot.current && dataset) pivot.current.setDataset(dataset); }, [dataset]);

  return <div ref={host} style={{ height }} />;
}

// App.jsx
import { useMemo } from 'react';
import { Dataset } from '@mdgs/pivotjet';
import { Pivot } from './Pivot';

export default function App({ rows }) {
  const dataset = useMemo(() => Dataset.fromRows(rows, ['Region', 'Product', { name: 'Revenue', role: 'measure' }]), [rows]);
  return <Pivot dataset={dataset} spec={{ rows: [{ field: 'Region' }], values: [{ field: 'Revenue' }] }} onChange={(s) => localStorage.setItem('layout', JSON.stringify(s))} />;
}
```

### Next.js (App Router or Pages)

The component above is browser-only, so load it without SSR:

```jsx
// app/pivot/page.jsx
'use client';
import dynamic from 'next/dynamic';
const Pivot = dynamic(() => import('../../components/Pivot').then((m) => m.Pivot), { ssr: false });

export default function Page() {
  return <Pivot dataset={/* from state, a fetch, or RemoteDataset */ null} />;
}
```

Fetch the data in a `useEffect` (or serve it from a route handler and use `RemoteDataset`); do not build a large `Dataset` during server rendering.

### Vue 3

```vue
<!-- Pivot.vue -->
<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue';
import { PivotDesigner } from '@mdgs/pivotjet';

const props = defineProps({ dataset: Object, spec: Object });
const emit = defineEmits(['change']);
const host = ref(null);
let pivot = null, off = null;                 // plain variables: never make the instance reactive

onMounted(() => {
  pivot = new PivotDesigner(host.value, { dataset: props.dataset, spec: props.spec });
  off = pivot.on('change', (s) => emit('change', s));
});
onBeforeUnmount(() => { if (off) off(); if (pivot) pivot.destroy(); });
watch(() => props.dataset, (ds) => { if (pivot && ds) pivot.setDataset(ds); });
</script>

<template><div ref="host" style="height: 600px"></div></template>
```

```vue
<!-- App.vue -->
<script setup>
import { shallowRef } from 'vue';
import { Dataset } from '@mdgs/pivotjet';
import Pivot from './Pivot.vue';

const dataset = shallowRef(null);             // shallowRef (or markRaw) keeps the Dataset un-proxied
fetch('/sales.json').then((r) => r.json()).then((rows) => { dataset.value = Dataset.fromRows(rows); });
</script>

<template><Pivot v-if="dataset" :dataset="dataset" @change="console.log" /></template>
```

### Nuxt 3

Name the component `components/Pivot.client.vue` (the `.client` suffix renders it only in the browser), or wrap it: `<ClientOnly><Pivot :dataset="dataset" /></ClientOnly>`. The component code is the Vue 3 sample above; keep the `Dataset` in `shallowRef`.

### Angular (standalone components, v15+)

```ts
// pivot.component.ts
import { AfterViewInit, Component, ElementRef, EventEmitter, Input, NgZone, OnChanges, OnDestroy, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Dataset, PivotDesigner, PivotSpec } from '@mdgs/pivotjet';

@Component({
  selector: 'app-pivot',
  standalone: true,
  template: '<div #host style="height: 600px"></div>',
})
export class PivotComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() dataset?: Dataset;
  @Input() spec?: PivotSpec;
  @Output() specChange = new EventEmitter<PivotSpec>();
  @ViewChild('host', { static: true }) host!: ElementRef<HTMLDivElement>;

  private pivot?: PivotDesigner;
  private off?: () => void;
  constructor(private zone: NgZone) {}

  ngAfterViewInit() {
    // run outside Angular so scrolling / dragging does not trigger change detection
    this.zone.runOutsideAngular(() => {
      this.pivot = new PivotDesigner(this.host.nativeElement, { dataset: this.dataset, spec: this.spec });
      this.off = this.pivot.on('change', (s) => this.zone.run(() => this.specChange.emit(s)));
    });
  }
  ngOnChanges(c: SimpleChanges) {
    if (c['dataset'] && this.dataset && this.pivot) this.pivot.setDataset(this.dataset);
  }
  ngOnDestroy() { this.off?.(); this.pivot?.destroy(); }
}
```

```html
<!-- app.component.html -->
<app-pivot [dataset]="dataset" [spec]="spec" (specChange)="save($event)"></app-pivot>
```

No wrapper needed if you prefer the web component: add `schemas: [CUSTOM_ELEMENTS_SCHEMA]`, `import '@mdgs/pivotjet/elements';` once, then `<pivotjet-designer [data]="dataset" [spec]="spec" (change)="save($event.detail)"></pivotjet-designer>`.

### Svelte / SvelteKit

```svelte
<!-- Pivot.svelte (Svelte 5) -->
<script>
  import { onMount } from 'svelte';
  import { PivotDesigner } from '@mdgs/pivotjet';

  let { dataset, spec, onchange } = $props();
  let host;
  let pivot;

  onMount(() => {                                  // runs in the browser only, so SvelteKit SSR is fine
    pivot = new PivotDesigner(host, { dataset, spec });
    const off = pivot.on('change', (s) => onchange?.(s));
    return () => { off(); pivot.destroy(); };
  });
  $effect(() => { if (pivot && dataset) pivot.setDataset(dataset); });
</script>

<div bind:this={host} style="height: 600px"></div>
```

```svelte
<script>
  import { Dataset } from '@mdgs/pivotjet';
  import Pivot from './Pivot.svelte';
  let dataset = $state.raw(null);                  // $state.raw: no deep proxy around the Dataset
  fetch('/sales.json').then((r) => r.json()).then((rows) => (dataset = Dataset.fromRows(rows)));
</script>

{#if dataset}<Pivot {dataset} onchange={(s) => console.log(s)} />{/if}
```

(Svelte 4: use `export let dataset;` and `$: if (pivot && dataset) pivot.setDataset(dataset);`.)

### SolidJS

```jsx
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
  return <div ref={host} style="height: 600px" />;
}
```

### Astro, Qwik, Lit and everything else

Use the web components: `import '@mdgs/pivotjet/elements'` in a client-side script, then `<pivotjet-designer>` / `<pivotjet-viewer>` in any template (Astro: put the import inside `<script>` so it runs in the browser). Set data with the `data` property and listen for the `change` event (`e.detail` is the spec). Without a bundler, load `https://unpkg.com/@mdgs/pivotjet` and use the `PivotJet` global as in the web-component sample above.

### Plain JavaScript, jQuery, server-rendered pages

```html
<div id="pivot" style="height: 600px"></div>
<script type="module">
  import { Dataset, PivotDesigner } from 'https://unpkg.com/@mdgs/pivotjet/dist/index.js';
  const rows = await (await fetch('/api/sales')).json();
  new PivotDesigner('#pivot', { dataset: Dataset.fromRows(rows), spec: { rows: [{ field: 'Region' }], values: [{ field: 'Revenue' }] } });
</script>
```

### Show a saved report from any stack

A saved report renders with no framework and no data (see *Reports*): `PivotJet.renderReport('#el', report)`, or serve the server's share page `/report/<dataset>/<id>` in an `<iframe>`.

## Loading data

| API | Use |
| --- | --- |
| `Dataset.fromRows(rows, fields?)` | array of objects |
| `Dataset.fromColumns({ a: [...], b: Float64Array })` | column arrays |
| `ds.addRowArrays(batch)` | positional arrays, fastest (~1.4 M rows/s) |
| `ds.loadAsync(asyncIterable)` | stream batches; yields to the UI between batches |
| `await loadCSV(fileOrResponseOrStream, opts)` | streaming CSV: quotes, CRLF, BOM, type inference. Never holds the file in memory |

Fields: `{ name, type?: 'string'|'number'|'date'|'boolean', role?: 'dimension'|'measure'|'both'|'skip' }`. By default numbers are measures and everything else is a dimension. Use `role: 'both'` for numeric fields you also want to group by (e.g. Year), and `role: 'skip'` for columns you never pivot (IDs, free text). That is also how you save memory.

## Pivot spec

```ts
{
  rows:    [{ field, bucket?: 'year'|'quarter'|'month'|'day', sort?: 'asc'|'desc'|'natural' }],
  cols:    [ /* same */ ],
  values:  [{ field, agg?: 'sum'|'count'|'avg'|'min'|'max'|'distinct'|'median', label?, format?, showAs?: 'value'|'pctRow'|'pctCol'|'pctGrand' }
            | { calc: '[A] / [B]', label?, format? }],
  filters: [{ field, include?: [...] } | { field, exclude?: [...] }],
  options: { grandTotals?, colSubtotals?, expandRows?, expandCols?, maxCells?, view?: 'table'|'chart', chart?: { type, ... } }
}
```

The spec is plain JSON: store it, send it, version it. Date buckets use UTC so results don't depend on the viewer's timezone. `{ agg: 'count' }` with no field counts rows.

## How it handles 10 million rows

- **Columnar, chunked storage.** Dimensions are dictionary-encoded into `Uint8/16/32Array` (width chosen per 131k-row chunk and upgraded on demand); measures are `Float64Array`. No per-row objects, so the cost is a few bytes per field per row. The benchmark dataset (6 dimensions + 3 measures × 10 M rows) uses **~320 MB**.
- **One scan, then work proportional to the result.** A single pass accumulates leaf cells into a dense typed array or (for large key spaces) a hash. Subtotals and grand totals are rolled up from leaf cells; every supported aggregate is decomposable, so they never rescan rows.
- **The UI never freezes.** Scans are time-sliced (≈24 ms) with progress and cancellation (`AbortSignal`); a newer request supersedes an older one automatically. Dictionary ordering is cached between queries.
- **Virtualized rendering.** Only visible cells exist in the DOM, and scroll positions are scaled so results with millions of rows stay under browser element-size limits.
- **Guard rails.** `maxCells` (default 2 M) rejects runaway pivots with a clear `PivotLimitError` after a few seconds, not an out-of-memory crash. Dimensions beyond `maxCardinality` (default 2 M distinct values, e.g. order IDs) are disabled with a warning.

### Measured (Node 24, 10,000,000 rows, 6 dims + 3 measures)

`npm run bench` reproduces these on your machine. Measured on an Intel i7-11800H (16 threads), 32 GB RAM, Windows 11, Node 24, with nothing else running.

| Operation | Time | Result cells |
| --- | --- | --- |
| Ingest 10 M rows | 4.6 s (2.2 M rows/s), **320 MB** data, 651 MB process | |
| Grand total | 0.07 s | 1 |
| Region × Channel (sum, avg, count) | 0.18 s | 45 |
| Year > Quarter × Region | 0.20 s | 234 |
| Category > Product (80k leaf rows) × Channel | 0.33 s | 400,205 |
| Customer (50k rows) × Year, 3 measures + min / max | 0.68 s | 300,006 |
| APAC only: Category > Product × Month (hash path) | 2.0 s | 1,183,014 |
| Filtered (APAC, Web), Category > Product | 0.13 s | 78,433 |
| Runaway pivot (38 M possible cells), refused by the `maxCells` guard | 0.75 s, `PivotLimitError` | |

The longest UI stall (time the page cannot respond) was about 20-60 ms for most pivots and at most about 210 ms.

In a Chromium-based browser the same 10 M dataset loads in 5.1 s into 320 MB of typed arrays; Region × Channel takes 0.13 s, Category > Product × Channel (400k cells) 0.30 s and Customer (50k rows) × Year 0.53 s. A 1.2 M-leaf-row pivot with roll-ups renders correctly across the whole scroll range (scroll scaling kicks in past ~8 M px).

### Measured: GST invoices, 10,000,000 line items

A realistic invoice register: **363,417 invoices with 5-50 items each** (10 M lines, 26 columns): invoice no / date / type, customer, GSTIN, place of supply, payment terms, salesperson, warehouse, item, HSN, UoM, GST rate, qty, rate, discount %, gross, discount, taxable value, CGST / SGST / IGST (IGST for inter-state), line total, plus credit notes. Source: [`bench/invoice-example.mjs`](bench/invoice-example.mjs) (`node --max-old-space-size=8192 bench/invoice-example.mjs`; add `ONLY=median` to run one case). Node 24, Intel i7-11800H (16 threads), 32 GB RAM, Windows 11.

| Operation | Time | Result cells |
| --- | --- | --- |
| Ingest 10 M lines × 26 columns | 11.5 s (0.87 M lines/s), **1.08 GB** data, 1.6 GB process | |
| Add formula column `[Taxable] / [Qty]` over all 10 M lines | 0.35 s | |
| Register totals (distinct invoices, lines, qty, taxable, CGST, SGST, IGST, total) | 0.46 s | 1 |
| Month × place of supply (GST summary) | 0.32 s | 275 |
| GSTR-1 style HSN summary (HSN > UoM, qty, taxable, CGST, SGST, IGST) | 0.31 s | 6,001 |
| GST rate × tax type | 0.25 s | 18 |
| Invoice-wise register (one row per invoice: lines, taxable, total) | 1.0 s | 363,418 |
| Customer (20k) × quarter, with distinct invoices | 1.4 s | 163,521 |
| Item group > item × quarter | 0.25 s | 27,369 |
| Average of a formula column by item group | 0.14 s | 41 |
| Credit notes only, customer > invoice | 0.10 s | 19,035 |
| Karnataka tax invoices only, item detail | 0.08 s | 3,001 |
| Median line value, salesperson × warehouse | 1.6 s | 156 |

Median and distinct count are the heavier aggregates (they cannot be rolled up from subtotals). With the typed-array fast path, median went from 19.8 s to 1.6 s and the register's distinct invoice count from 1.3 s to 0.46 s on this data. The Customer × quarter pivot is too wide for the fast path and still uses the hash route (1.4-2.5 s across runs).

Memory scales linearly: about **110 bytes per line for this 26-column table**, so a 32 GB machine holds roughly 250 M such lines in memory. Beyond that use streaming or a server (next section).

#### Streaming: 9,997,706 invoices, 275,000,000 line items (55.4 GB CSV)

The same register at 27× the size, read with `StreamSource` (`csvFileStream`) so memory stays flat while every pivot re-reads the file. Generate with `node bench/invoice-example.mjs 275e6 --no-load --csv invoices.csv`, then `node bench/invoice-stream.mjs invoices.csv`. Same machine as above, file on a second drive.

| Pivot over 275 M lines | Time | Throughput | Process memory |
| --- | --- | --- | --- |
| Register totals (lines, qty, taxable, CGST, SGST, IGST, total) ² | 21.2 min | 0.22 M lines/s | 522 MB |
| Month × place of supply (275 cells) ² | 21.1 min | 0.22 M lines/s | 542 MB |
| GSTR-1 style HSN summary (6,001 cells) | 17.8 min | 0.26 M lines/s | 540 MB |
| Credit notes only, GST rate × tax type | 10.5 min | 0.44 M lines/s | 608 MB |

² These two ran while other tests were using the machine, so they are slightly pessimistic.

Streaming is bounded by CSV parsing (about 45-55 MB/s on one core), not by the pivot, so memory never grows with the file but each pivot costs a full read; a filter that discards most lines is about twice as fast. For interactive use on data this size, load it once into a server with enough RAM (about 30 GB for these 26 columns) or pre-aggregate; use streaming for scheduled reports and one-off questions.

### Limits worth knowing

- An in-memory `Dataset` lives in one tab/process. 10 M rows is comfortable; for more, use a **server** or **streaming** (next section).
- Result size matters more than input size. Group by something with 5 M distinct values and you'll hit `maxCells`, by design.
- `distinct` and `median` are not decomposable, so they cost more time and memory than `sum`. They take a fast path (flat typed arrays, a few times faster) while the per-cell state fits roughly 50 MB / 12 M cells, and fall back to hash maps for very wide pivots such as one row per customer with distinct invoices. State is guarded by `maxHolisticEntries` (default 20 M) and fails with a clear `PivotLimitError`.

## Beyond one tab's memory

Three ways to go past what a browser tab can hold:

**1. Streaming (any file size, bounded memory).** Rows are never stored; every pivot re-reads the source. Memory is proportional to the *result*, not the input.

```js
import { csvFileStream } from '@mdgs/pivotjet/node';
const src = await csvFileStream('huge.csv');            // or StreamSource.fromCSV(() => fetch(url))
const result = await src.compute(spec, { onProgress });  // same PivotResult as an in-memory Dataset
```

Measured: a 10 M-row, 562 MB CSV pivots in ~26 s with Node limited to 300 MB of heap (in-memory: ~19 s to load once, then ~0.2 s per pivot). Throughput is about 0.4 M rows/s, so 100 M rows is roughly 4+ minutes per pivot (extrapolated, not measured). Streaming does not support drill-through, distinct-count or median.

**2. Server.** Load the data once in a Node process and let any browser pivot it remotely. Only the (small) result crosses the network.

```bash
npx @mdgs/pivotjet serve data.csv --port 8080 --token SECRET --layouts-dir ./layouts
npx @mdgs/pivotjet serve data.csv --stream           # bounded-memory server
```

```js
import { createPivotServer } from '@mdgs/pivotjet/server';
createPivotServer({ sources: { sales: ds }, token: 'SECRET', cors: true, layouts: { dir: './layouts' } }).listen(8080);

// browser
const remote = await PivotJet.RemoteDataset.connect('http://host:8080', 'sales', { token: 'SECRET' });
new PivotJet.PivotDesigner('#app', { dataset: remote });   // viewer, designer, charts and export all work
```

The server holds the rows in *its* RAM, so the practical limit is that machine's memory (or use `--stream`). A client disconnect aborts the computation. Results travel as a compact binary payload and are identical to local results (tested).

**3. Pre-aggregate** upstream (SQL, warehouse) and pivot the summary.

## Aggregates

`sum | count | avg | min | max | distinct | median`. **distinct** is exact. **median** uses a log-bucket sketch with ~0.1% relative error (exact when values are well separated).

## Calculated fields and values

- **Calculated field** (per record, in memory): `ds.addCalculatedField({ name: 'Margin', formula: '([Revenue] - [Cost]) / [Revenue]' })`, then use it like any measure. Also in the designer (＋ fx next to Fields).
- **Calculated value** (on the result, any source including remote and streaming): `{ calc: '[Revenue] / [Orders]', label: 'AOV', format: 'currency' }`, or with aggregates inline: `sum(Revenue) / distinct(Customer)`. Works at every subtotal and grand total, so ratios are correct rather than averaged.

Formulas support `+ - * / ( )`, comparison, `abs round floor ceil sqrt ln log10 exp pow min max if iferror`, `[Field With Spaces]`. They are parsed and compiled by a small safe interpreter (no `eval`). Null propagates; divide by zero gives null.

## Charts

Column, bar, stacked column/bar, line, area, stacked area, pie, donut, rendered as dependency-free SVG with tooltips, legend toggling and click events.

```js
new PivotViewer('#app', { dataset: ds, spec, view: 'chart', chart: { type: 'stackedColumn' } }); // or toggle Table/Chart in the designer
viewer.downloadChartSVG();
const svg = renderSVG(buildChartModel(result), { type: 'line', inline: true });  // headless
```

## Export: CSV, Excel, PDF

```js
viewer.downloadCSV(); viewer.downloadXLSX(); viewer.downloadPDF({ title: 'Sales' });
const bytes = toXLSX(result);          // Uint8Array, real .xlsx (OOXML), numeric cells with formats
const pdf = toPDF(result, { locale: 'en-US', pageSize: 'a4', orientation: 'landscape' });
```

```bash
npx @mdgs/pivotjet pivot data.csv --stream --rows Region,Date@year --cols Channel --values sum:Revenue,count --out report.xlsx
```

Excel is limited to 1,048,576 rows × 16,384 columns (a clear error is thrown beyond that). PDF paginates and splits wide pivots into column bands. PDF number formatting uses the machine's locale unless you pass `locale`.

## Per-cell formatting

Rules are plain JSON in `spec.options.cellRules`, so they save with layouts and reports. Each rule picks cells (by value, kind, row/column path, condition) and sets a style, number format or text. Later rules override earlier ones.

```js
viewer.setCellRules([
  { scope: { value: 'Revenue', kind: 'leaf' }, when: { op: '<', a: 0 }, style: { color: '#9c0006', background: '#ffc7ce', bold: true } },
  { scope: { kind: 'grand' }, style: { bold: true, background: '#e3e9f4' } },
  { scope: { row: ['East', 'Widget'], col: ['2024'], value: 'Revenue', exact: true }, format: { style: 'currency', currency: 'EUR' }, text: 'see note' },
  { when: { op: 'empty' }, text: '–' },
]);
```

| Field | Meaning |
| --- | --- |
| `scope.value` | value index or its label / field name (omit = every value) |
| `scope.kind` | `any` (default), `leaf`, `sub` (subtotals), `grand`, `total` (sub + grand) |
| `scope.row`, `scope.col` | label path of a row / column; matches that node and everything under it, `exact: true` for only that node, `[]` = grand total |
| `when` | `{ op, a, b }`, op: `> >= < <= = != between outside empty notempty` |
| `format` | any number format: preset or Intl options with `prefix` / `suffix` |
| `text` | literal text shown instead of the number |
| `style` | `color`, `background`, `bold`, `italic`, `underline`, `align`, `font` (family), `size` (5-96) |

Rules apply on screen, in **print**, **Excel** (real cell fills, fonts, number formats) and **PDF** (fills, text colour, bold, italic, underline, font family and size, alignment). In the designer use **Cell formats ▾**, or **right-click any cell** to format just that cell. Use hex or `rgb()`/`hsl()` colours if you need them in Excel/PDF (about 40 CSS colour names are supported); on screen a fill without a text colour gets readable black or white text automatically. CSV always contains raw numbers. A malformed rule fails with `Cell rule #n: ...`.

### PDF fonts

The PDF writer knows the 12 standard fonts (Helvetica, Times, Courier x regular/bold/italic/bold-italic; names such as Arial, Georgia, `serif`, `monospace` map to them). Their width tables cover ASCII; other characters use a default width. For any other font, or for non-Latin text, **embed your own TrueType/OpenType file**; TrueType is subset to the characters used, so a report adds only a few kB.

```js
toPDF(result, { fonts: { Inter: { regular: interBytes, bold: interBoldBytes } }, font: 'Inter' });
new Viewer(el, { dataset, pdfFonts: { Inter: { regular: bytes } } });   // viewer / designer export
```

Bold or italic without a matching file falls back to the regular file. Fonts whose licence forbids embedding (restricted `fsType`) are refused with an error. OpenType/CFF (`.otf`) fonts are embedded whole, not subset. On the server: `--pdf-font Inter=Inter.ttf --pdf-font Inter:bold=Inter-Bold.ttf`.

## Print

`viewer.print()` prints the **whole** pivot (not just the visible window) plus the chart when it is showing, with per-cell formatting, repeated header rows on every page and your title / subtitle / footer / page size / orientation (`spec.options.print`, saved with layouts and reports). Choose "Save as PDF" in the browser dialog for a file. The designer has **Print ▾**; standalone report pages have a Print button. Headless: `toPrintHTML(result, opts)` / `toHTMLTable(result)` return HTML (also handy for e-mail).

## Reports: publish a pivot, render it later

A **report** is one JSON document that holds everything needed to show the pivot again:

| Saved | Where |
| --- | --- |
| dimensions, values, filters, number formats, calculated **values** | `spec` |
| calculated **fields** (formula columns on the dataset) | `fields` |
| per-cell format rules | `spec.options.cellRules` |
| print setup | `spec.options.print` |
| table / chart view and chart settings | `spec.options` |
| expansion, sort, column widths | `state` |
| locale, title, description, author, source | top level |
| source column list (documentation) | `schema` |
| frozen numbers (optional) | `snapshot` |

```js
const report = viewer.toReport({ title: 'Q4 sales', author: 'Finance' });   // or createReport({ spec, result, fields, state })
JSON.stringify(report);                                                       // save it anywhere

renderReport('#app', report);                          // offline: the frozen snapshot, no server or data
renderReport('#app', report, { dataset });             // live: recomputes on current data; formula columns are re-created if missing
```

- **Snapshot** reports show the exact numbers at save time (expand/collapse, sort, chart toggle, print and Excel/PDF/CSV export all work; drill-through needs live data).
- **Live** reports (no result passed to `createReport`) always show current data. `applyReportFields(dataset, report)` adds the report's formula columns to an in-memory `Dataset`; a server or streamed source cannot add fields, so there the columns must already exist (you get a clear error naming the field and formula).
- **Standalone page:** one self-contained `.html` file (about 170 kB, no network, with a Print button) that anyone can open or email.

From the designer: **Export ▾ → Report file (.json)** or **Standalone page (.html)**. From the CLI:

```bash
npx @mdgs/pivotjet pivot sales.csv --rows Region --cols Channel --values sum:Revenue --out q4.html --title "Q4 sales"
npx @mdgs/pivotjet pivot sales.csv --rows Region --values sum:Revenue --out q4.json     # report file
npx @mdgs/pivotjet report q4.json --out q4.html                                          # json -> standalone page
```

Reports carry a format marker and version; `parseReport()` rejects anything else, including malformed rules, with a clear error.

### Reports stored on the server

Start the server with `--reports` (memory) or `--reports-dir ./reports` (files, survive restarts), or `createPivotServer({ reports: { dir } })`. The designer then shows **Reports ▾**: save, open, version history, PDF / Excel download, copy share link, delete.

| Endpoint | |
| --- | --- |
| `GET /api/:ds/reports` | list |
| `POST /api/:ds/reports` | `{ report, id?, baseVersion? }` creates, or adds a version |
| `GET /api/:ds/reports/:id[?version=n]` | load |
| `GET /api/:ds/reports/:id/versions` | version list |
| `DELETE /api/:ds/reports/:id` | delete |
| `GET /api/:ds/reports/:id/export?format=pdf, xlsx, html or json [&live=0/1]` | server-rendered file with the report's cell formats, print setup and fonts (locale defaults to `en-US` unless the report stores one) |
| `GET /report/:ds/:id` | share page: renders the report in any browser (asks for the token on a protected server) |

- Each save is a new **version** (the last 20 are kept). Pass `baseVersion` (the version you edited): if someone saved since, you get HTTP 409 / `ConflictError` instead of an overwrite.
- Saving a report whose formula columns are missing adds them to the server's in-memory dataset; a streamed source cannot, and the save is refused with a message.
- The token goes in the `Authorization` header; `?token=` is accepted only on export downloads, so those links open directly.
- From code: `remoteDataset.reportStore()` (`list/load/save/versions/remove/exportBytes/shareUrl`), `ReportStore` with your own adapter, or `LocalStorageReportStore` in the browser (about 5 MB: save without a snapshot, or use a server).

## Saved layouts

The designer has a built-in **Layouts** menu: save, load, set default (auto-applied on start), delete.

- Browser default: `localStorage`. `layouts: false` disables it; `layoutsKey` namespaces it.
- Any backend: `layouts: new RestAdapter('/api/layouts', { token })`, or your own `{ read(), write(state) }` adapter.
- With `RemoteDataset` against `pivotjet serve`, layouts are stored on the server per dataset (shared between users, optionally as JSON files).
- Headless: `new LayoutStore(adapter)` with `list / load / save / remove / setDefault / getDefault`.

## Memory option

For very large numeric columns, `{ name: 'Revenue', precision: 'single' }` stores the measure as Float32: half the memory, ~7 significant digits.

## Events (viewer & designer)

`compute-start`, `compute-end` (result), `cellclick`, `drill`, `toggle`, `sort`, `view`, `chartclick`, `error`; designer adds `change` (spec), `layout-save`, `layout-load`, `field-added`. `on()` returns an unsubscribe function.

Double-click a cell (or press Enter on a selected one) to drill into the raw records behind it. Arrow keys move the selection.

## Theming

CSS variables on `.mp-root` (`--mp-bg`, `--mp-fg`, `--mp-accent`, `--mp-line`, …). `theme: 'light' | 'dark' | 'auto'` follows `prefers-color-scheme`. Styles are injected automatically; there is no CSS file to import.

