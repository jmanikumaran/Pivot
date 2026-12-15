# Online examples

Small projects that install `@mdgs/pivotjet` from npm and show the designer on 200,000 made-up sales rows. Open one in StackBlitz (nothing to install on your machine), or run it locally.

| Example | Version tested | Open in StackBlitz | Run locally |
| --- | --- | --- | --- |
| Plain JavaScript | any modern browser | [Open](https://stackblitz.com/github/jmanikumaran/Pivot/tree/main/examples/online/vanilla?file=main.js) | `cd vanilla && npm install && npm run dev` |
| React | 19.3 | [Open](https://stackblitz.com/github/jmanikumaran/Pivot/tree/main/examples/online/react?file=src/Pivot.jsx) | `cd react && npm install && npm run dev` |
| Next.js | 16.5 | [Open](https://stackblitz.com/github/jmanikumaran/Pivot/tree/main/examples/online/nextjs?file=app/PivotPage.jsx) | `cd nextjs && npm install && npm run dev` |
| Vue 3 | 3.5 | [Open](https://stackblitz.com/github/jmanikumaran/Pivot/tree/main/examples/online/vue?file=src/Pivot.vue) | `cd vue && npm install && npm run dev` |
| Angular | 22 (needs TypeScript 6.0) | [Open](https://stackblitz.com/github/jmanikumaran/Pivot/tree/main/examples/online/angular?file=src/app/pivot.component.ts) | `cd angular && npm install && npm run dev` |
| Svelte | 5.61 | [Open](https://stackblitz.com/github/jmanikumaran/Pivot/tree/main/examples/online/svelte?file=src/Pivot.svelte) | `cd svelte && npm install && npm run dev` |
| SolidJS | 1.9 | [Open](https://stackblitz.com/github/jmanikumaran/Pivot/tree/main/examples/online/solid?file=src/Pivot.jsx) | `cd solid && npm install && npm run dev` |
| Web components (Lit, Qwik, Astro, any) | any modern browser | [Open](https://stackblitz.com/github/jmanikumaran/Pivot/tree/main/examples/online/web-components?file=main.js) | `cd web-components && npm install && npm run dev` |

The README has a table of [supported framework versions](../../README.md#try-it-online); the Angular example needs TypeScript 6.0 because Angular 22 does. Each example has the same three rules as the README: create the designer once the element exists, update it with `setDataset()`, destroy it on unmount. Replace `makeRows()` in `data.js` with rows from your own API.
