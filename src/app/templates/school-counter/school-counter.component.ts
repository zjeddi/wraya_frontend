import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-school-counter',
  imports: [CommonModule],
  templateUrl: './school-counter.component.html',
  styleUrl: './school-counter.component.less'
})
export class SchoolCounterComponent {
  @Input() counters: any;
}
