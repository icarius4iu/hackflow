import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DeliveryMetricsSidebarComponent } from '../../components/delivery-metrics/delivery-metrics-sidebar/delivery-metrics-sidebar.component';
import { DeliveryMetricsHeaderComponent } from '../../components/delivery-metrics/delivery-metrics-header/delivery-metrics-header.component';
import { DeliveryMetricsChecklistComponent } from '../../components/delivery-metrics/delivery-metrics-checklist/delivery-metrics-checklist.component';
import { DeliveryMetricsStatsComponent } from '../../components/delivery-metrics/delivery-metrics-stats/delivery-metrics-stats.component';

@Component({
  selector: 'app-delivery-metrics',
  templateUrl: './delivery-metrics.component.html',
  styleUrl: './delivery-metrics.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    DeliveryMetricsSidebarComponent,
    DeliveryMetricsHeaderComponent,
    DeliveryMetricsChecklistComponent,
    DeliveryMetricsStatsComponent
  ],
})
export class DeliveryMetricsComponent {}
