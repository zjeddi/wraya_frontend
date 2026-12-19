import { Component, Input } from '@angular/core';
import { Counter } from '../../../models/counter.model';
import { DecimalPipe } from '@angular/common';

@Component({
    preserveWhitespaces: false,
    selector: 'counter-info',
    imports: [
      DecimalPipe
    ],
    templateUrl: './counter-info.component.html',
    styleUrl: './counter-info.component.css'
})
export class CounterInfoComponent {

  counterThreshold: number = 10;
  @Input() counter: Counter = new Counter();
}
