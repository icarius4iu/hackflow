import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-workload-header',
  imports: [CommonModule],
  templateUrl: './workload-header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkloadHeaderComponent {}
