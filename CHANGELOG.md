# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[semantic versioning](https://semver.org/) (breaking changes are allowed in any `0.x` release).

## [Unreleased]

## [0.1.3]

### Fixed
- `import '@mdgs/pivotjet/elements'` now registers `<pivotjet-designer>` and `<pivotjet-viewer>` in bundlers (Vite, webpack, Rollup). The `sideEffects` setting still named the old source file, so bundlers dropped the import.
- README images no longer point at a specific version.

### Added
- Online examples (StackBlitz) for plain JavaScript, React, Vue, Angular, Svelte, SolidJS and web components, and a table of supported framework versions in the README.

## [0.1.2]

### Changed
- The package now ships minified bundles in `dist/` (ES modules, CommonJS and a browser build) instead of the readable `src/` folder, and no source maps. The public API and import paths are unchanged, except that `@mdgs/pivotjet/src/...` no longer exists; use `@mdgs/pivotjet`, `/core`, `/elements`, `/server` or `/node`.
- The package is about 35% smaller.

## [0.1.1]
(Not released separately; its changes are part of 0.1.2.)

### Fixed
- PDF: the "Truncated: N more rows" note is no longer cut short when the table is narrow.

### Changed
- Live demo at https://jmanikumaran.github.io/Pivot/ and a public source repository.
- The build now runs before the tests in CI and before publishing (some server tests use the built bundle).
- `npm test` runs on Node 18 and 20 as well.

## [0.1.0]

First public release of `@mdgs/pivotjet`.

### Added
- Columnar, dictionary-encoded engine that pivots 10M+ rows in the browser or Node; streaming mode (bounded memory) and a built-in server / `RemoteDataset` for 100M+ rows.
- Aggregates: sum, count, avg, min, max, distinct count and median (fast paths for both holistic aggregates), calculated fields.
- Virtualized viewer with expand/collapse, subtotals, grand totals, sorting, drill-through and charts.
- Drag-and-drop designer with side zones for rows/columns, a "Configure fields" dialog, saved layouts and conditional cell formats.
- Excel, PDF (with fonts), CSV and HTML export; portable reports; reports stored on the server.
- Web components (`@mdgs/pivotjet/elements`), TypeScript types and integration samples for React, Vue, Angular, Svelte, Solid and plain JavaScript.
