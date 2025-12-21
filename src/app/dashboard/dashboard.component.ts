import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DashboardSidebarComponent } from './components/dashboard-sidebar.component';
import { DashboardHeaderComponent } from './components/dashboard-header.component';
import { CountdownTimerComponent } from './components/countdown-timer.component';
import { PhaseTimelineComponent } from './components/phase-timeline.component';
import { QuickActionsComponent } from './components/quick-actions.component';
import { TeamMilestonesComponent } from './components/team-milestones.component';
import { AlertsComponent } from './components/alerts.component';
import { DashboardFooterComponent } from './components/dashboard-footer.component';

@Component({
    selector: 'app-dashboard',
    imports: [
        RouterModule,
        DashboardSidebarComponent,
        DashboardHeaderComponent,
        CountdownTimerComponent,
        PhaseTimelineComponent,
        QuickActionsComponent,
        TeamMilestonesComponent,
        AlertsComponent,
        DashboardFooterComponent
    ],
    templateUrl: './dashboard.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent { }
