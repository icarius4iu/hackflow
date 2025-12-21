import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-delivery-metrics-sidebar',
  imports: [CommonModule],
  templateUrl: './delivery-metrics-sidebar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeliveryMetricsSidebarComponent {}
