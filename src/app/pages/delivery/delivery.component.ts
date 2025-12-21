import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-delivery',
  imports: [CommonModule],
  templateUrl: './delivery.component.html',
  styleUrls: ['./delivery.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeliveryComponent {

}
