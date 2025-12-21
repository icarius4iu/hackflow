import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
    selector: 'app-alerts',
    templateUrl: './alerts.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AlertsComponent { }
