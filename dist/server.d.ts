import type { Server } from 'node:http';
import type { PivotSource } from './core.js';

export interface PivotServerOptions {
  /** name -> Dataset | StreamSource */
  sources: Record<string, PivotSource>;
  /** require "Authorization: Bearer <token>" */
  token?: string;
  /** true = allow any origin, or a specific origin string */
  cors?: boolean | string;
  maxCells?: number;
  /** persist saved designer layouts per dataset: in memory (true) or as JSON files in `dir` */
  layouts?: boolean | { dir?: string };
  /** saved, versioned reports per dataset with server-rendered PDF/Excel/HTML and a share page: in memory (true) or JSON files in `dir` */
  reports?: boolean | { dir?: string; keepVersions?: number };
  /** PDF fonts: family -> { regular, bold, italic, boldItalic } as file paths or bytes */
  fonts?: Record<string, Partial<Record<'regular' | 'bold' | 'italic' | 'boldItalic', string | Uint8Array>>>;
}
/** HTTP server exposing pivot/distinct/drill/layouts endpoints plus a ready-made designer page. Call `.listen(port)`. */
export function createPivotServer(opts: PivotServerOptions): Server;
