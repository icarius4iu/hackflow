import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
    selector: 'app-countdown-timer',
    templateUrl: './countdown-timer.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountdownTimerComponent { }
