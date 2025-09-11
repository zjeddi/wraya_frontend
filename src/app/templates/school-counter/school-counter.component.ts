import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { NgxAnimatedCounterModule } from '@bugsplat/ngx-animated-counter';
import { IconsModule } from '../icons/icons.module'

@Component({
  selector: 'app-school-counter',
  imports: [CommonModule, NgxAnimatedCounterModule, IconsModule],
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
  tzinterval: number = 1;
  ointerval: number = 1;
  oginterval: number = 1;
  osinterval: number = 1;
  uinterval: number = 1;
  upbinterval: number = 1;
  uprinterval: number = 1;
  u1interval: number = 1;
  u2interval: number = 1;
  u3interval: number = 1;
  uincrement: number = 1;
  upbincrement: number = 1;
  uprincrement: number = 1;
  arinterval: number = 1;
  arincrement: number = 1;
  khinterval: number = 1;
  qcinterval: number = 1;
  mccinterval: number = 1;
  rccinterval: number = 1;
  acinterval: number = 1;
  spinterval: number = 1;

  ngOnInit() {
    this.yinterval = 5000 / this.counters.yexperience;
    this.sinterval =  (this.counters.student > 5000) ? 1 : Math.round(10000 / this.counters.student);
    this.sincrement = (this.counters.student > 5000) ? Math.round(this.counters.student / 2500) : 1;
    this.ainterval = (this.counters.alumni > 5000) ? 1 : Math.round(10000 / this.counters.alumni);
    this.aincrement = (this.counters.alumni > 5000) ? Math.round(this.counters.alumni / 2500) : 1;
    this.pinterval = (this.counters.staff > 5000) ? 1 : Math.round(10000 / this.counters.staff);
    this.tzinterval = (this.counters.tizhooshan > 5000) ? 1 : Math.round(10000 / this.counters.tizhooshan);
    this.ointerval = (this.counters.olympiad > 5000) ? 1 : Math.round(10000 / this.counters.olympiad);
    this.oginterval = (this.counters.olympiadgold > 5000) ? 1 : Math.round(10000 / this.counters.olympiadgold);
    this.osinterval = (this.counters.olympiadsilver > 5000) ? 1 : Math.round(10000 / this.counters.olympiadsilver);
    this.uinterval =  (this.counters.university > 5000) ? 1 : Math.round(10000 / this.counters.university);
    this.uincrement = (this.counters.university > 5000) ? Math.round(this.counters.university / 2500) : 1;
    this.upbinterval =  (this.counters.publicuniversity > 5000) ? 1 : Math.round(10000 / this.counters.publicuniversity);
    this.upbincrement = (this.counters.publicuniversity > 5000) ? Math.round(this.counters.publicuniversity / 2500) : 1;
    this.uprinterval =  (this.counters.privateuniversity > 5000) ? 1 : Math.round(10000 / this.counters.privateuniversity);
    this.uprincrement = (this.counters.privateuniversity > 5000) ? Math.round(this.counters.privateuniversity / 2500) : 1;
    this.u1interval =  (this.counters.conquereonedigit > 5000) ? 1 : Math.round(10000 / this.counters.conquereonedigit);
    this.u2interval =  (this.counters.conqueretwodigit > 5000) ? 1 : Math.round(10000 / this.counters.conqueretwodigit);
    this.u3interval =  (this.counters.conquerethreedigit > 5000) ? 1 : Math.round(10000 / this.counters.conquerethreedigit);
    this.arinterval = (this.counters.area > 5000) ? 1 : Math.round(10000 / this.counters.area);
    this.arincrement = (this.counters.area > 5000) ? Math.round(this.counters.area / 2500) : 1;
    this.khinterval = (this.counters.kharazmi > 5000) ? 1 : Math.round(10000 / this.counters.kharazmi);
    this.qcinterval = (this.counters.qurancompetition > 5000) ? 1 : Math.round(10000 / this.counters.qurancompetition);
    this.mccinterval = (this.counters.mehrchallenge > 5000) ? 1 : Math.round(10000 / this.counters.mehrchallenge);
    this.rccinterval = (this.counters.researchcompetition > 5000) ? 1 : Math.round(10000 / this.counters.researchcompetition);
    this.acinterval = (this.counters.culturecompetition > 5000) ? 1 : Math.round(10000 / this.counters.culturecompetition);
    this.spinterval = (this.counters.sportcompetition > 5000) ? 1 : Math.round(10000 / this.counters.sportcompetition);
  }
}
