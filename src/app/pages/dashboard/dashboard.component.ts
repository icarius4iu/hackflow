import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DashboardSidebarComponent } from '../../components/dashboard/dashboard-sidebar/dashboard-sidebar.component';
import { DashboardHeaderComponent } from '../../components/dashboard/dashboard-header/dashboard-header.component';
import { CountdownTimerComponent } from '../../components/dashboard/countdown-timer/countdown-timer.component';
import { PhaseTimelineComponent } from '../../components/dashboard/phase-timeline/phase-timeline.component';
import { QuickActionsComponent } from '../../components/dashboard/quick-actions/quick-actions.component';
import { TeamMilestonesComponent } from '../../components/dashboard/team-milestones/team-milestones.component';
import { AlertsComponent } from '../../components/dashboard/alerts/alerts.component';
import { DashboardFooterComponent } from '../../components/dashboard/dashboard-footer/dashboard-footer.component';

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
