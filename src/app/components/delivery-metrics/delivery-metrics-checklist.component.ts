import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-delivery-metrics-checklist',
  imports: [CommonModule],
  templateUrl: './delivery-metrics-checklist.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeliveryMetricsChecklistComponent {}
