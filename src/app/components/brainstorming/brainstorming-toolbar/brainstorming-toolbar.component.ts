
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-brainstorming-toolbar',
  imports: [CommonModule],
  templateUrl: './brainstorming-toolbar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrainstormingToolbarComponent {}
