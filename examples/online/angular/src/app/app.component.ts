import { Component } from '@angular/core';
import { Dataset } from '@mdgs/pivotjet';
import { PivotComponent } from './pivot.component';
// @ts-ignore: plain JavaScript module with the sample rows
import { FIELDS, SPEC, makeRows } from '../data.js';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PivotComponent],
  template: `
    <div style="height: 100%; display: flex; flex-direction: column">
      <div style="padding: 8px 12px; background: #0f172a; color: #fff">
        <b>pivotjet</b> - {{ dataset.rowCount.toLocaleString() }} rows. Rows fields: {{ rowsText() }}
      </div>
      <div style="flex: 1; min-height: 0; padding: 8px">
        <app-pivot [dataset]="dataset" [spec]="spec" (specChange)="layout = $event" />
      </div>
    </div>
  `,
})
export class AppComponent {
  // Replace makeRows() with rows from your own API.
  dataset: Dataset = Dataset.fromRows(makeRows(200000), FIELDS as any);
  spec = SPEC;
  layout: any = SPEC;
  rowsText() { return (this.layout.rows || []).map((r: any) => r.field).join(' > ') || 'none'; }
}
