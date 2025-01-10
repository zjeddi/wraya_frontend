import { appConfig } from './../../app.config';
import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { NgxAnimatedCounterModule } from '@bugsplat/ngx-animated-counter';

@Component({
  selector: 'app-school-counter',
  imports: [CommonModule, NgxAnimatedCounterModule],
  templateUrl: './school-counter.component.html',
  styleUrl: './school-counter.component.less'
})
export class SchoolCounterComponent implements OnInit {
  @Input() counters: any;
  yinterval: number = 1;
  sinterval: number = 1;
  sincrement: number = 1;
  ainterval: number = 1;
  aincrement: number = 1;
  pinterval: number = 1;
  ointerval: number = 1;
  uinterval: number = 1;
  uincrement: number = 1;
  arinterval: number = 1;
  arincrement: number = 1;

  ngOnInit() {
    this.yinterval = 5000 / this.counters.yexperience;
    this.sinterval =  (this.counters.student > 5000) ? 1 : Math.round(5000 / this.counters.student);
    this.sincrement = (this.counters.student > 5000) ? Math.round(this.counters.student / 5000) : 1;
    this.ainterval = (this.counters.alumni > 5000) ? 1 : Math.round(5000 / this.counters.alumni);
    this.aincrement = (this.counters.alumni > 5000) ? Math.round(this.counters.alumni / 5000) : 1;
    this.pinterval = (this.counters.staff > 5000) ? 1 : Math.round(5000 / this.counters.staff);
    this.ointerval = (this.counters.olympiad > 5000) ? 1 : Math.round(5000 / this.counters.olympiad);
    this.uinterval =  (this.counters.university > 5000) ? 1 : Math.round(5000 / this.counters.university);
    this.uincrement = (this.counters.university > 5000) ? 2 : 1;
    this.arinterval = (this.counters.area > 5000) ? 1 : Math.round(5000 / this.counters.area);
    this.arincrement = (this.counters.area > 5000) ? Math.round(this.counters.area / 5000) : 1;
  }
}
