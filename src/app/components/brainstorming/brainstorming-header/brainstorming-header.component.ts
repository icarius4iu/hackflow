
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-brainstorming-header',
  imports: [CommonModule],
  templateUrl: './brainstorming-header.component.html',
  styleUrls: ['./brainstorming-header.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrainstormingHeaderComponent {}
