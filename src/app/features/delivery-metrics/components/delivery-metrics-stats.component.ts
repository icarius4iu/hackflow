import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-delivery-metrics-stats',
  imports: [CommonModule],
  templateUrl: './delivery-metrics-stats.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeliveryMetricsStatsComponent {}
