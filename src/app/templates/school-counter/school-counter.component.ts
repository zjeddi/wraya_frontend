import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { NgxAnimatedCounterModule } from '@bugsplat/ngx-animated-counter';

@Component({
  selector: 'app-school-counter',
  imports: [CommonModule, NgxAnimatedCounterModule],
  templateUrl: './school-counter.component.html',
  styleUrl: './school-counter.component.less'
})
export class SchoolCounterComponent {
[x: string]: any;
  @Input() counters: any;
}
