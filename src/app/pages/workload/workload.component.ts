import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WorkloadHeaderComponent } from '../../components/workload/workload-header/workload-header.component';
import { WorkloadSidebarComponent } from '../../components/workload/workload-sidebar/workload-sidebar.component';
import { WorkloadTimelineComponent } from '../../components/workload/workload-timeline/workload-timeline.component';

@Component({
  selector: 'app-workload',
  templateUrl: './workload.component.html',
  styleUrls: ['./workload.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    WorkloadHeaderComponent,
    WorkloadSidebarComponent,
    WorkloadTimelineComponent,
  ],
})
export class WorkloadComponent {}
