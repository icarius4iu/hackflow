import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-delivery-metrics-header',
  imports: [CommonModule],
  templateUrl: './delivery-metrics-header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeliveryMetricsHeaderComponent {}
