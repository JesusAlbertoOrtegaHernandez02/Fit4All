import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-routine-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './routine-card.component.html',
  styleUrls: ['./routine-card.component.css']
})
export class RoutineCardComponent {
  @Input() routine: any;
}
