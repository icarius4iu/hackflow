import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
    selector: 'app-phase-timeline',
    templateUrl: './phase-timeline.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PhaseTimelineComponent { }
