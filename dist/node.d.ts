import type { Dataset, StreamSource, CsvLoadOptions, PivotReport } from './core.js';

/** A thunk giving a fresh read stream per call (what StreamSource.fromCSV wants). */
export function csvFileSource(path: string): () => any;
/** Load a CSV file into memory; the file itself is streamed. `onProgress` also receives `fraction` (0..1). */
export function loadCSVFile(path: string, opts?: CsvLoadOptions & { onProgress?: (p: { rows: number; bytes: number; fraction: number; done?: boolean }) => void }): Promise<Dataset>;
/** Bounded-memory source over a CSV file of any size; every pivot re-reads the file. */
export function csvFileStream(path: string, opts?: { delimiter?: string; fields?: any[] }): Promise<StreamSource>;
/** Standalone .html for a report (embeds the browser bundle from this package's dist/). */
export function reportToHTMLFile(report: PivotReport, opts?: { bundle?: string; theme?: 'light' | 'dark' | 'auto' }): Promise<string>;
