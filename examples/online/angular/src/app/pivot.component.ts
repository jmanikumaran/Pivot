import { AfterViewInit, Component, ElementRef, EventEmitter, Input, NgZone, OnChanges, OnDestroy, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Dataset, PivotDesigner } from '@mdgs/pivotjet';

@Component({
  selector: 'app-pivot',
  standalone: true,
  template: '<div #host style="height: 100%"></div>',
  styles: [':host { display: block; height: 100%; }'],
})
export class PivotComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() dataset?: Dataset;
  @Input() spec?: any;
  @Output() specChange = new EventEmitter<any>();
  @ViewChild('host', { static: true }) host!: ElementRef<HTMLDivElement>;

  private pivot?: PivotDesigner;
  private off?: () => void;
  constructor(private zone: NgZone) {}

  ngAfterViewInit() {
    // run outside Angular so scrolling and dragging do not trigger change detection
    this.zone.runOutsideAngular(() => {
      this.pivot = new PivotDesigner(this.host.nativeElement, { dataset: this.dataset, spec: this.spec });
      this.off = this.pivot.on('change', (s: any) => this.zone.run(() => this.specChange.emit(s)));
    });
  }
  ngOnChanges(c: SimpleChanges) {
    if (c['dataset'] && this.dataset && this.pivot) this.pivot.setDataset(this.dataset);
  }
  ngOnDestroy() { this.off?.(); this.pivot?.destroy(); }
}
