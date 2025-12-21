import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-workload-sidebar',
  imports: [CommonModule],
  templateUrl: './workload-sidebar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkloadSidebarComponent {}
