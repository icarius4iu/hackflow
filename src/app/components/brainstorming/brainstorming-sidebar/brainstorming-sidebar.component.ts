
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-brainstorming-sidebar',
  imports: [CommonModule],
  templateUrl: './brainstorming-sidebar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrainstormingSidebarComponent {}
