import type { PivotSource, PivotSpec, PivotResult, AxisNode, ValueSpec, ChartOptions, ChartModel, LayoutAdapter, ExportOptions, PivotReport, ReportMeta, CellRule, ViewState, PrintOptions } from './core.js';
type Dataset = PivotSource;
export * from './core.js';

export interface ViewerOptions {
  /** blank header rows reserved under the column headers (the designer uses 1 for its in-grid Rows zone) */
  headerExtraRows?: number;
  /** show the row-dimension names in the grid corner (default true) */
  cornerLabels?: boolean;
  /** embedded TrueType/OpenType fonts for PDF export, by family name */
  pdfFonts?: Record<string, import('./core.js').PdfFontFiles>;
  dataset?: Dataset;
  spec?: PivotSpec;
  rowHeight?: number;
  colWidth?: number;
  rowHeaderWidth?: number;
  theme?: 'light' | 'dark' | 'auto';
  locale?: string;
  grandTotals?: boolean;
  colSubtotals?: boolean;
  expandRows?: boolean | number | 'auto';
  expandCols?: boolean | number | 'auto';
  statusBar?: boolean;
  /** show Expand / Collapse / Export buttons in the status bar */
  actions?: boolean;
  /** double-click a cell to see its source records */
  drill?: boolean;
  drillLimit?: number;
  emptyText?: string;
  maxCells?: number;
  /** 'table' (default) or 'chart' */
  view?: 'table' | 'chart';
  chart?: ChartOptions;
  /** conditional / per-cell format rules (also read from spec.options.cellRules) */
  cellRules?: CellRule[];
  /** initial view state (see getState) */
  state?: ViewState;
}

export interface CellInfo {
  rowNode: AxisNode;
  colNode: AxisNode;
  valueIndex: number;
  value: number | null;
  row: string[];
  col: string[];
  measure: ValueSpec;
}

type Off = () => void;

export class PivotViewer {
  constructor(container: HTMLElement | string, options?: ViewerOptions);
  readonly dataset: Dataset | null;
  setData(dataset: Dataset): Promise<PivotResult | null>;
  setSpec(spec: PivotSpec): Promise<PivotResult | null>;
  getSpec(): PivotSpec;
  getResult(): PivotResult | null;
  setResult(result: PivotResult): void;
  setOptions(options: Partial<ViewerOptions>): void;
  refresh(): Promise<PivotResult | null>;
  expandAll(axis?: 'rows' | 'cols'): void;
  collapseAll(axis?: 'rows' | 'cols'): void;
  expandToLevel(level: number, axis?: 'rows' | 'cols'): void;
  sortByColumn(columnIndex: number, dir?: 'asc' | 'desc' | null): void;
  drill(rowIndex: number, columnIndex: number): Promise<void>;
  exportCSV(opts?: { subtotals?: boolean; grandTotals?: boolean; delimiter?: string }): string;
  downloadCSV(filename?: string, opts?: { subtotals?: boolean; grandTotals?: boolean; delimiter?: string }): void;
  exportXLSX(opts?: ExportOptions & { sheetName?: string }): Uint8Array;
  exportPDF(opts?: ExportOptions & { title?: string; pageSize?: 'a4' | 'letter'; orientation?: 'landscape' | 'portrait'; locale?: string }): Uint8Array;
  downloadXLSX(filename?: string, opts?: ExportOptions & { sheetName?: string }): void;
  downloadPDF(filename?: string, opts?: ExportOptions & { title?: string; locale?: string }): void;
  downloadChartSVG(filename?: string): void;
  setView(view: 'table' | 'chart'): void;
  getView(): 'table' | 'chart';
  setChartOptions(opts: ChartOptions): void;
  /** current pivot (spec, view and a snapshot of the numbers) as a portable report */
  toReport(meta?: ReportMeta): PivotReport;
  getCellRules(): CellRule[];
  /** validates (throws PivotError), re-renders, stores in the spec so layouts/reports keep them */
  setCellRules(rules: CellRule[]): void;
  getState(): ViewState;
  setState(state: ViewState | null): void;
  /** open the browser print dialog for the whole pivot (and chart); defaults from spec.options.print */
  print(opts?: PrintOptions): string;
  toPrintHTML(opts?: PrintOptions): string;
  /** download as .report.json, or as a standalone .html page (needs the browser bundle via <script> or bundleUrl) */
  downloadReport(filename?: string | null, meta?: ReportMeta, opts?: { html?: boolean; bundleUrl?: string }): Promise<void>;
  on(event: 'compute-start', fn: (e: { spec: PivotSpec }) => void): Off;
  on(event: 'compute-end', fn: (r: PivotResult) => void): Off;
  on(event: 'cellclick', fn: (e: CellInfo) => void): Off;
  on(event: 'drill', fn: (e: CellInfo & { rows: any[]; total: number }) => void): Off;
  on(event: 'cellcontext', fn: (e: CellInfo & { event: MouseEvent; clientX: number; clientY: number }) => void): Off;
  on(event: 'rules', fn: (rules: CellRule[]) => void): Off;
  on(event: 'view', fn: (e: { view: 'table' | 'chart' }) => void): Off;
  on(event: 'chartclick', fn: (e: any) => void): Off;
  on(event: 'toggle' | 'sort' | 'render' | 'cancel' | 'rowclick', fn: (e: any) => void): Off;
  on(event: 'error', fn: (e: Error) => void): Off;
  destroy(): void;
}

export interface DesignerOptions {
  /** where the Rows / Columns drop zones live: 'grid' (default, in the grid's top-left corner) or 'top' (all four zones in a strip above the grid) */
  fieldZones?: 'grid' | 'top';
  /** saved reports: a store (e.g. LocalStorageReportStore), false to hide the menu; a RemoteDataset with server reports uses the server */
  reports?: false | import('./core.js').ReportStoreApi;
  /** font families offered in the cell-format and print editors */
  fontFamilies?: string[];
  dataset?: Dataset;
  spec?: PivotSpec;
  autoUpdate?: boolean;
  theme?: 'light' | 'dark' | 'auto';
  viewerOptions?: ViewerOptions;
  /** saved layouts: true (browser localStorage, default), false, or a LayoutAdapter. A RemoteDataset with server layouts uses the server. */
  layouts?: boolean | LayoutAdapter;
  /** localStorage namespace for saved layouts */
  layoutsKey?: string;
  /** URL of pivotjet.min.js, used by Export > Standalone page when not loaded via <script> */
  bundleUrl?: string;
}

export class PivotDesigner {
  constructor(container: HTMLElement | string, options?: DesignerOptions);
  getSpec(): PivotSpec;
  setSpec(spec: PivotSpec): void;
  setDataset(dataset: Dataset): void;
  getViewer(): PivotViewer;
  /** open the Configure fields (columns / rows / values) or Configure filters dialog */
  openConfigDialog(mode?: 'fields' | 'filters'): void;
  /** open a saved report document (spec, cell formats, view state; formula columns are re-created on in-memory data) */
  loadReport(report: PivotReport | string, ref?: { id: string; version: number }): void;
  refresh(): Promise<PivotResult | null>;
  on(event: 'change', fn: (spec: PivotSpec) => void): Off;
  on(event: 'compute-end', fn: (r: PivotResult) => void): Off;
  on(event: 'cellclick', fn: (e: CellInfo) => void): Off;
  on(event: 'layout-save' | 'layout-load' | 'field-added' | 'drill' | 'error', fn: (e: any) => void): Off;
  destroy(): void;
}

export class PivotChart {
  constructor(container: HTMLElement | string, opts?: ChartOptions & { result?: PivotResult; height?: number | string });
  setResult(result: PivotResult): void;
  setOptions(opts: ChartOptions): void;
  getModel(): ChartModel | null;
  toSVG(): string;
  on(event: 'pointclick' | 'legendtoggle', fn: (e: any) => void): Off;
  destroy(): void;
}

/**
 * Render a saved report. Live (recomputed from `dataset`) when a dataset is given, otherwise from the embedded snapshot.
 */
export function renderReport(container: HTMLElement | string, report: PivotReport | string, options?: ViewerOptions & { dataset?: Dataset; mode?: 'auto' | 'live' | 'snapshot' }): PivotViewer;

export function injectStyles(): void;
