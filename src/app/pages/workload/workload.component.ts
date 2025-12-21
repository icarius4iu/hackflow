import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
    selector: 'app-workload',
    templateUrl: './workload.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkloadComponent { }
