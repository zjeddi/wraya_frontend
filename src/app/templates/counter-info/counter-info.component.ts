import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Counter } from '../../models/counter.model';

@Component({
  preserveWhitespaces: false,
  selector: 'app-counter-info',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './counter-info.component.html',
  styles: `app-counter-info { display: block }`
})
export class CounterInfoComponent {

  counterThreshold: number = 10;
  @Input() counter: Counter = new Counter();
}
