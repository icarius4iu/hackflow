import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-workload-timeline',
  imports: [CommonModule],
  templateUrl: './workload-timeline.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkloadTimelineComponent {}
