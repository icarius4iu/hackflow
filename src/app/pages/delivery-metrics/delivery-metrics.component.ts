import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DeliveryMetricsSidebarComponent } from '../../components/delivery-metrics/delivery-metrics-sidebar.component';
import { DeliveryMetricsHeaderComponent } from '../../components/delivery-metrics/delivery-metrics-header.component';
import { DeliveryMetricsChecklistComponent } from '../../components/delivery-metrics/delivery-metrics-checklist.component';
import { DeliveryMetricsStatsComponent } from '../../components/delivery-metrics/delivery-metrics-stats.component';

@Component({
  selector: 'app-delivery-metrics',
  templateUrl: './delivery-metrics.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DeliveryMetricsSidebarComponent,
    DeliveryMetricsHeaderComponent,
    DeliveryMetricsChecklistComponent,
    DeliveryMetricsStatsComponent,
  ],
})
export class DeliveryMetricsComponent {}
