// Type definitions for pivotjet (DOM-free core).

export type FieldType = 'auto' | 'string' | 'number' | 'date' | 'boolean';
export type FieldRole = 'auto' | 'dimension' | 'measure' | 'both' | 'skip';

export interface FieldDef {
  name: string;
  label?: string;
  type?: FieldType;
  /** auto: numbers become measures, everything else dimensions. 'both' keeps a dictionary AND numeric values. 'skip' ignores the column. */
  role?: FieldRole;
  /** 'single' stores a measure as Float32 (half the memory, ~7 digits). Default 'double'. */
  precision?: 'single' | 'double';
}

export interface FieldInfo {
  name: string;
  label: string;
  type: Exclude<FieldType, 'auto'>;
  role: Exclude<FieldRole, 'auto'>;
  isDimension: boolean;
  isMeasure: boolean;
  /** true when a dimension exceeded `maxCardinality` and was disabled */
  overflow: boolean;
  cardinality: number | null;
  /** present for calculated fields */
  formula?: string;
  precision?: 'single' | 'double';
}

export interface DatasetOptions {
  /** Max distinct values per dimension (default 2,000,000). */
  maxCardinality?: number;
}

export interface CalculatedFieldDef {
  name: string;
  label?: string;
  /** row-level formula over other fields, e.g. "[Revenue] / [Qty]" */
  formula: string;
}

export class Dataset {
  constructor(fields?: Array<string | FieldDef> | null, opts?: DatasetOptions);
  static fromRows(rows: Record<string, any>[], fields?: Array<string | FieldDef> | null, opts?: DatasetOptions): Dataset;
  static fromColumns(columns: Record<string, ArrayLike<any>>, fields?: Array<string | FieldDef> | null, opts?: DatasetOptions): Dataset;
  readonly rowCount: number;
  readonly fields: Array<FieldDef & { index: number }>;
  readonly warnings: string[];
  /** Append row objects. */
  addRows(rows: Record<string, any>[]): this;
  /** Append positional rows (values in field order). Fastest ingestion path. */
  addRowArrays(rows: any[][]): this;
  addRow(row: any[]): this;
  addColumns(columns: Record<string, ArrayLike<any>>): this;
  /** Stream batches from an (async) iterable of row-object arrays (or positional arrays). */
  loadAsync(source: AsyncIterable<any[]> | Iterable<any[]>, opts?: { positional?: boolean; onProgress?: (p: { rows: number; done?: boolean }) => void; signal?: AbortSignal; sliceMs?: number }): Promise<this>;
  /** Add a row-level calculated field (computed once, stored as a measure column). */
  addCalculatedField(def: CalculatedFieldDef): this;
  fieldInfo(): FieldInfo[];
  hasField(name: string): boolean;
  compute(spec: PivotSpec, opts?: ComputeOptions): Promise<PivotResult>;
  drill(result: PivotResult, row: AxisNode, col: AxisNode, opts?: { limit?: number; signal?: AbortSignal }): Promise<DrillResult>;
  distinct(name: string, opts?: { search?: string; limit?: number }): { total: number; items: Array<{ code: number; value: any; label: string }> };
  memoryUsage(): number;
}

export interface CsvLoadOptions {
  dataset?: Dataset;
  delimiter?: string;
  header?: boolean;
  columns?: string[];
  fields?: Array<FieldDef>;
  sampleRows?: number;
  maxCardinality?: number;
  onProgress?: (p: { rows: number; bytes: number; done?: boolean }) => void;
  signal?: AbortSignal;
}
/** Stream a CSV (string, Blob/File, fetch Response, ReadableStream or (async) iterable) into a Dataset. */
export function loadCSV(source: any, opts?: CsvLoadOptions): Promise<Dataset>;

export class CsvParser {
  constructor(opts: { delimiter?: string; onRow: (row: string[]) => void });
  write(chunk: string): void;
  end(): void;
}

/** distinct is exact; median is a sketch accurate to about 0.1%. */
export type Aggregate = 'sum' | 'count' | 'avg' | 'min' | 'max' | 'distinct' | 'median';
export type DateBucket = 'year' | 'quarter' | 'month' | 'day';
export type ShowAs = 'value' | 'pctRow' | 'pctCol' | 'pctGrand';
export type NumberFormat = 'number' | 'integer' | 'currency' | 'percent' | 'compact' | Intl.NumberFormatOptions & { preset?: string; prefix?: string; suffix?: string } | ((v: number) => string);

export interface DimSpec {
  field: string;
  /** group dates (UTC) */
  bucket?: DateBucket;
  sort?: 'asc' | 'desc' | 'natural';
  label?: string;
}
export interface ValueSpec {
  /** field name, or '*' / omitted for a row count */
  field?: string;
  agg?: Aggregate;
  /** result-level formula over other values, e.g. "[Revenue] / [Orders]" or "sum(Revenue) / distinct(Customer)" */
  calc?: string;
  label?: string;
  format?: NumberFormat;
  showAs?: ShowAs;
}
export interface FilterSpec {
  field: string;
  include?: any[];
  exclude?: any[];
}
export interface PivotOptions {
  grandTotals?: boolean;
  colSubtotals?: boolean;
  /** true | false | number of levels | 'auto' */
  expandRows?: boolean | number | 'auto';
  expandCols?: boolean | number | 'auto';
  maxCells?: number;
  /** presentation used by the viewer/designer */
  view?: 'table' | 'chart';
  chart?: ChartOptions;
  /** conditional / per-cell formatting; applies in the viewer, print, Excel and PDF */
  cellRules?: CellRule[];
  /** print + PDF defaults */
  print?: PrintOptions;
}
export interface PrintOptions { font?: string; title?: string; subtitle?: string; footer?: string; pageSize?: 'a4' | 'letter' | 'a3' | 'legal'; orientation?: 'landscape' | 'portrait'; subtotals?: boolean; maxRows?: number }
export interface PivotSpec {
  rows?: Array<string | DimSpec>;
  cols?: Array<string | DimSpec>;
  values?: Array<string | ValueSpec>;
  filters?: FilterSpec[];
  options?: PivotOptions;
}

export class AxisNode {
  readonly id: number;
  /** -1 for the grand-total root */
  readonly level: number;
  readonly parent: AxisNode | null;
  children: AxisNode[];
  readonly label: string;
  readonly key: string;
  readonly isLeaf: boolean;
  path(): string[];
}

export interface PivotStats {
  rows: number;
  matchedRows: number;
  leafCells: number;
  cells: number;
  ms: number;
  dense: boolean;
}

export class PivotResult {
  readonly rowRoot: AxisNode;
  readonly colRoot: AxisNode;
  readonly rowDims: Required<DimSpec>[];
  readonly colDims: Required<DimSpec>[];
  readonly values: Array<Required<Pick<ValueSpec, 'field' | 'agg' | 'label' | 'showAs'>> & ValueSpec>;
  readonly stats: PivotStats;
  /** Value for a (row, column) node pair (use rowRoot/colRoot for totals); honours showAs. null when empty. */
  get(row: AxisNode, col: AxisNode, valueIndex?: number): number | null;
  /** Value ignoring showAs. */
  base(row: AxisNode, col: AxisNode, valueIndex?: number): number | null;
  has(row: AxisNode, col: AxisNode): boolean;
  sortBy(axis: 'rows' | 'cols', otherNode: AxisNode, valueIndex: number, dir?: 'asc' | 'desc'): void;
  resetSort(axis?: 'rows' | 'cols'): void;
  leaves(axis: 'rows' | 'cols'): AxisNode[];
  csvLines(opts?: { subtotals?: boolean; grandTotals?: boolean; delimiter?: string }): Generator<string>;
  toCSV(opts?: { subtotals?: boolean; grandTotals?: boolean; delimiter?: string }): string;
}

export interface ComputeOptions {
  signal?: AbortSignal;
  /** called with 0..1 while scanning */
  onProgress?: (p: number) => void;
  /** guard against runaway results (default 2,000,000) */
  maxCells?: number;
  /** time slice before yielding to the event loop (default 24 ms) */
  sliceMs?: number;
  /** guard for distinct/median state (default 20,000,000 entries) */
  maxHolisticEntries?: number;
}

export function computePivot(dataset: Dataset, spec: PivotSpec, opts?: ComputeOptions): Promise<PivotResult>;
export function drillRows(dataset: Dataset, result: PivotResult, row: AxisNode, col: AxisNode, opts?: { limit?: number; signal?: AbortSignal }): Promise<{ rows: Array<Record<string, any>>; total: number }>;
export function normalizeSpec(dataset: Dataset, spec: PivotSpec): any;
export function makeFormatter(fmt?: NumberFormat, locale?: string): (v: number | null) => string;
export function compareValues(a: any, b: any): number;

export class PivotError extends Error {}
export class PivotLimitError extends PivotError {}
export class AbortError extends Error {}

export const AGGREGATES: Aggregate[];
export const DATE_BUCKETS: DateBucket[];
export const CHUNK_SIZE: number;

// ---------------------------------------------------------------- formulas
export class FormulaError extends PivotError {}
export const AGG_FUNCS: string[];
export function compileFormula(src: string, opts?: { aggregates?: boolean }): { refs: string[]; evaluate: (get: (name: string) => number | null) => number | null };

// ---------------------------------------------------------------- data sources
/** Anything a viewer/designer can pivot: Dataset, StreamSource, RemoteDataset. */
export interface PivotSource {
  readonly rowCount: number | null;
  fieldInfo(): FieldInfo[];
  hasField(name: string): boolean;
  compute(spec: PivotSpec, opts?: ComputeOptions): Promise<PivotResult>;
  distinct(name: string, opts?: { search?: string; limit?: number }): Promise<DistinctResult> | DistinctResult;
  drill?(result: PivotResult, row: AxisNode, col: AxisNode, opts?: { limit?: number; signal?: AbortSignal }): Promise<DrillResult>;
  memoryUsage(): number;
}
export interface DistinctResult { total: number; items: Array<{ code?: number; value: any; label: string }> }
export interface DrillResult { rows: Array<Record<string, any>>; total: number }

export function csvHead(source: any, opts?: { delimiter?: string; header?: boolean; columns?: string[]; sampleRows?: number }): Promise<{ columns: string[]; sample: string[][] }>;
export function csvBatches(source: any, opts?: { delimiter?: string; header?: boolean; batchSize?: number }): AsyncGenerator<string[][]>;

/** Bounded-memory pivot over a re-readable source (never holds the rows). No drill, distinct-count or median. */
export class StreamSource implements PivotSource {
  /** open: () => any CSV source accepted by loadCSV (e.g. () => fetch(url), or a file stream thunk) */
  static fromCSV(open: () => any, opts?: { delimiter?: string; fields?: FieldDef[]; header?: boolean; columns?: string[]; sampleRows?: number }): Promise<StreamSource>;
  constructor(opts: { open: () => AsyncIterable<any[]>; fields: Array<string | FieldDef>; positional?: boolean; totalRows?: number | null });
  readonly rowCount: number | null;
  fieldInfo(): FieldInfo[];
  hasField(name: string): boolean;
  compute(spec: PivotSpec, opts?: ComputeOptions): Promise<PivotResult>;
  distinct(name: string, opts?: { search?: string; limit?: number }): Promise<DistinctResult>;
  /** always rejects: drill-through is not available while streaming */
  drill(): Promise<never>;
  memoryUsage(): number;
}
export function computePivotStream(source: any, fields: any, spec: PivotSpec, opts?: ComputeOptions): Promise<PivotResult>;
export function drillByPath(dataset: Dataset, spec: PivotSpec, rowPath: string[], colPath: string[], opts?: { limit?: number; signal?: AbortSignal }): Promise<DrillResult>;

export interface RemoteOptions {
  token?: string;
  headers?: Record<string, string>;
  fetch?: typeof fetch;
}
/** Client for `createPivotServer` / the `pivotjet serve` CLI. */
export class RemoteDataset implements PivotSource {
  static connect(baseUrl: string, name: string, opts?: RemoteOptions): Promise<RemoteDataset>;
  readonly rowCount: number | null;
  readonly supportsDrill: boolean;
  readonly supportsLayouts: boolean;
  readonly supportsReports: boolean;
  /** store for saved reports on the server (throws when the server has reports disabled) */
  reportStore(): RestReportStore;
  fieldInfo(): FieldInfo[];
  hasField(name: string): boolean;
  compute(spec: PivotSpec, opts?: ComputeOptions): Promise<PivotResult>;
  distinct(name: string, opts?: { search?: string; limit?: number }): Promise<DistinctResult>;
  drill(result: PivotResult, row: AxisNode, col: AxisNode, opts?: { limit?: number; signal?: AbortSignal }): Promise<DrillResult>;
  /** adapter that stores layouts on the server */
  layoutAdapter(): LayoutAdapter;
  memoryUsage(): number;
}
export function serializeResult(result: PivotResult): any;
export function deserializeResult(payload: any): PivotResult;

// ---------------------------------------------------------------- saved layouts
export interface LayoutState { layouts: Array<{ id: string; name: string; spec: PivotSpec; updated: number }>; defaultId: string | null }
export interface LayoutAdapter { read(): Promise<LayoutState>; write(state: LayoutState): Promise<void> }
export class MemoryAdapter implements LayoutAdapter { constructor(state?: LayoutState); read(): Promise<LayoutState>; write(s: LayoutState): Promise<void> }
export class LocalStorageAdapter implements LayoutAdapter { constructor(namespace?: string, storage?: Pick<Storage, 'getItem' | 'setItem'>); read(): Promise<LayoutState>; write(s: LayoutState): Promise<void> }
export class RestAdapter implements LayoutAdapter { constructor(url: string, opts?: { headers?: Record<string, string>; token?: string; fetch?: typeof fetch }); read(): Promise<LayoutState>; write(s: LayoutState): Promise<void> }
export interface LayoutSummary { id: string; name: string; updated: number; isDefault: boolean }
export class LayoutStore {
  constructor(adapter?: LayoutAdapter);
  readonly adapter: LayoutAdapter;
  list(): Promise<LayoutSummary[]>;
  load(id: string): Promise<{ id: string; name: string; spec: PivotSpec } | null>;
  /** saving an existing name overwrites it */
  save(name: string, spec: PivotSpec, opts?: { id?: string }): Promise<LayoutSummary>;
  remove(id: string): Promise<void>;
  setDefault(id: string | null): Promise<void>;
  getDefault(): Promise<{ id: string; name: string; spec: PivotSpec } | null>;
}

// ---------------------------------------------------------------- export
export const XLSX_MAX_ROWS: number;
export const XLSX_MAX_COLS: number;
export type PdfFontFiles = { regular?: Uint8Array; bold?: Uint8Array; italic?: Uint8Array; boldItalic?: Uint8Array };
export interface ExportOptions { subtotals?: boolean; grandTotals?: boolean; date?: Date; /** per-cell rules (array or compiled with compileCellRules) */ rules?: CellRule[] | CellRuleEvaluator; locale?: string }
/** Real .xlsx workbook (one sheet). Throws a clear error beyond Excel's 1,048,576 x 16,384 limit. */
export function toXLSX(result: PivotResult, opts?: ExportOptions & { sheetName?: string }): Uint8Array;
/** Paginated PDF table; wide pivots split into column bands. Pass `locale` for deterministic number formatting. */
export function toPDF(result: PivotResult, opts?: ExportOptions & { pageSize?: 'a4' | 'letter' | 'a3' | 'legal'; orientation?: 'landscape' | 'portrait'; fontSize?: number; margin?: number; title?: string; subtitle?: string; maxRows?: number; locale?: string; /** default font family */ font?: string; /** embedded TrueType/OpenType fonts by family name */ fonts?: Record<string, PdfFontFiles>; footer?: string }): Uint8Array;
/** Browser only. */
export function downloadBlob(bytes: Uint8Array | string, filename: string, mime?: string): void;

// ---------------------------------------------------------------- charts
export type ChartType = 'column' | 'bar' | 'stackedColumn' | 'stackedBar' | 'line' | 'area' | 'stackedArea' | 'pie' | 'donut';
export const CHART_TYPES: ChartType[];
export interface ChartOptions {
  type?: ChartType;
  /** row level used for categories (default 0) */
  rowLevel?: number | 'leaf';
  /** column level used for series (default 0) */
  colLevel?: number | 'leaf';
  valueIndex?: number;
  maxCategories?: number;
  maxSeries?: number;
  hidden?: number[];
  seriesIndex?: number;
}
export interface ChartModel {
  categories: Array<{ label: string; node: AxisNode }>;
  series: Array<{ label: string; node: AxisNode; values: Array<number | null> }>;
  [k: string]: any;
}
export function buildChartModel(result: PivotResult, opts?: ChartOptions): ChartModel;
export function renderSVG(model: ChartModel, opts?: { type?: ChartType; width?: number; height?: number; hidden?: number[]; inline?: boolean; theme?: 'light' | 'dark'; colors?: object; seriesIndex?: number }): string;

// ---------------------------------------------------------------- reports
export const REPORT_FORMAT: 'pivotjet-report';
export const REPORT_VERSION: number;
export interface PivotReport {
  format: 'pivotjet-report';
  version: number;
  title: string;
  description: string;
  author: string;
  created: string;
  source: { name?: string; url?: string } | null;
  locale: string | null;
  spec: PivotSpec;
  /** calculated (formula) columns that live on the dataset */
  fields: Array<{ name: string; label: string; formula: string }>;
  /** documentation of the source columns at save time */
  schema: Array<{ name: string; label: string; type: string; role: string }> | null;
  /** expansion, sort and sizing */
  state: ViewState | null;
  /** frozen numbers; null for a live-only report */
  snapshot: { at: string; result: any } | null;
}
export interface ReportMeta { title?: string; description?: string; author?: string; source?: { name?: string; url?: string } }
export interface ViewState { expRows?: number | 'all'; expCols?: number | 'all'; rowOpen?: Array<[string, boolean]>; colOpen?: Array<[string, boolean]>; sort?: { key: string; kind: string; j: number; dir: 'asc' | 'desc' } | null; colWidth?: number; rowHeight?: number; rowHeaderWidth?: number; view?: 'table' | 'chart' }
/** Build a portable report. With a `result` the numbers are embedded so it renders offline (snapshot: false to omit). */
export function createReport(o: ReportMeta & { spec: PivotSpec; result?: PivotResult; snapshot?: boolean; fields?: Array<{ name: string; label?: string; formula: string }>; schema?: any[]; state?: ViewState; locale?: string }): PivotReport;
/** Validate a report (JSON text or object); throws PivotError otherwise. */
export function parseReport(input: string | object): PivotReport;
/** Self-contained .html that renders the snapshot offline. `bundle` = source of dist/pivotjet.min.js. */
export function reportToHTML(report: PivotReport, opts: { bundle: string; theme?: 'light' | 'dark' | 'auto' }): string;

// ---------------------------------------------------------------- per-cell formatting
export interface CellStyle { color?: string; background?: string; bold?: boolean; italic?: boolean; underline?: boolean; align?: 'left' | 'center' | 'right'; /** font family */ font?: string; /** size 5-96 */ size?: number }
export interface CellRule {
  name?: string;
  scope?: {
    /** value index (0-based) or its label / field name; omit for every value */
    value?: number | string;
    kind?: 'any' | 'leaf' | 'sub' | 'grand' | 'total';
    /** label path of a row / column node; matches it and everything below (exact: only that node). [] = grand total */
    row?: string[];
    col?: string[];
    exact?: boolean;
  };
  when?: { op: '>' | '>=' | '<' | '<=' | '=' | '!=' | 'between' | 'outside' | 'empty' | 'notempty'; a?: number; b?: number };
  format?: NumberFormat;
  /** literal text shown instead of the number */
  text?: string;
  style?: CellStyle;
}
export interface CellMatch { fmt?: NumberFormat; fmtFn?: (v: number | null) => string; text?: string; style?: CellStyle }
export type CellRuleEvaluator = (row: AxisNode, col: AxisNode, valueIndex: number, value: number | null) => CellMatch | null;
/** Validate rules; throws PivotError("Cell rule #n: ...") */
export function cleanRules(rules: CellRule[] | null | undefined): CellRule[];
export function compileCellRules(rules: CellRule[], result: PivotResult, opts?: { locale?: string }): CellRuleEvaluator | null;
export function styleCss(style?: CellStyle): string;
export function parseColor(css: string): [number, number, number] | null;
export function excelNumFmt(fmt?: NumberFormat, showAs?: ShowAs): string | null;
/** The pivot as an HTML <table> (inline styles, rules applied). */
export function toHTMLTable(result: PivotResult, opts?: { rules?: CellRule[] | CellRuleEvaluator; locale?: string; subtotals?: boolean; grandTotals?: boolean; maxRows?: number }): string;
/** A complete printable HTML document. */
export function toPrintHTML(result: PivotResult, opts?: PrintOptions & { rules?: CellRule[] | CellRuleEvaluator; locale?: string; grandTotals?: boolean; chartSVG?: string; fontSize?: number }): string;
export function applyReportFields(dataset: any, report: PivotReport | string): string[];

export interface ReportSummary { id: string; title: string; description: string; author: string; created: number; updated: number; version: number; hasSnapshot: boolean }
export interface ReportVersionInfo { version: number; updated: number; title: string; hasSnapshot: boolean }
export interface ReportSaveResult { id: string; version: number; updated: number }
export interface ReportStoreApi {
  list(): Promise<ReportSummary[]>;
  load(id: string, opts?: { version?: number }): Promise<PivotReport | null>;
  save(report: PivotReport, opts?: { id?: string; baseVersion?: number }): Promise<ReportSaveResult>;
  versions(id: string): Promise<ReportVersionInfo[]>;
  remove(id: string): Promise<void>;
}
export interface ReportAdapter { get(id: string): Promise<any | null>; put(id: string, doc: any): Promise<void>; del(id: string): Promise<void>; all(): Promise<any[]> }
export class ConflictError extends Error { status: 409; current?: number }
export class NotFoundError extends Error { status: 404 }
export const REPORT_ID: RegExp;
export class ReportStore implements ReportStoreApi {
  constructor(adapter: ReportAdapter, opts?: { keepVersions?: number; validate?: (report: any) => void });
  list(): Promise<ReportSummary[]>;
  load(id: string, opts?: { version?: number }): Promise<PivotReport | null>;
  save(report: PivotReport, opts?: { id?: string; baseVersion?: number }): Promise<ReportSaveResult>;
  versions(id: string): Promise<ReportVersionInfo[]>;
  remove(id: string): Promise<void>;
}
export class MemoryReportAdapter implements ReportAdapter { get(id: string): Promise<any | null>; put(id: string, doc: any): Promise<void>; del(id: string): Promise<void>; all(): Promise<any[]> }
export class LocalStorageReportAdapter implements ReportAdapter { constructor(namespace?: string, storage?: any); get(id: string): Promise<any | null>; put(id: string, doc: any): Promise<void>; del(id: string): Promise<void>; all(): Promise<any[]> }
export class LocalStorageReportStore extends ReportStore { constructor(namespace?: string, opts?: { storage?: any; keepVersions?: number }) }
export class RestReportStore implements ReportStoreApi {
  constructor(url: string, opts?: { headers?: Record<string, string>; token?: string; fetch?: typeof fetch });
  list(): Promise<ReportSummary[]>;
  load(id: string, opts?: { version?: number }): Promise<PivotReport | null>;
  save(report: PivotReport, opts?: { id?: string; baseVersion?: number }): Promise<ReportSaveResult>;
  versions(id: string): Promise<ReportVersionInfo[]>;
  remove(id: string): Promise<void>;
  /** server-rendered export, sent with the Authorization header */
  exportBytes(id: string, format?: 'pdf' | 'xlsx' | 'html' | 'json', opts?: { live?: boolean }): Promise<Uint8Array>;
  shareUrl(id: string): string;
}
