import { AuthService } from './../../services/auth.service';
import { Component, OnInit } from '@angular/core';
import { SessionData } from '../../models/common/session-data.model';
import { Router } from '@angular/router';
import { SessionService } from '../../services/session.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-app-menu-page',
  imports: [CommonModule],
  templateUrl: './app-menu-page.component.html',
  styleUrl: './app-menu-page.component.less'
})
export class AppMenuPageComponent implements OnInit {
  data!: SessionData;
  msg!: boolean;
  calendar!: boolean;
  karbarg!: boolean;
  report!: boolean;
  homework!: boolean;
  principal!: boolean;
  finance!: boolean;
  texam!: boolean;
  dexam!: boolean;
  vote!: boolean;

  constructor(private router: Router, 
    private authService: AuthService,
    public sessionService: SessionService) { }
  
  ngOnInit() {
    this.data = this.sessionService.data;
    const control = 1048575; // this.authService.user.control;
    this.msg = ((control & 64) === 64);
    this.calendar = ((control & 128) === 128);
    this.karbarg = ((control & 256) === 256);
    this.report = ((control & 512) === 512);
    this.homework = ((control & 1024) === 1024);
    this.principal = ((control & 2048) === 2048);
    this.finance = ((control & 4096) === 4096);
    this.texam = ((control & 8192) === 8192);
    this.dexam = ((control & 16384) === 16384);
    this.vote = ((control & 32768) === 32768);
  }

  groupsClick() {
    this.router.navigate(['app/groups']);
  }

  messagesClick() {
    this.router.navigate(['messages']);
    this.sessionService.resetNotification("message");
  }
  
  yreportsClick() {
    this.router.navigate(['reports/R']);
    this.sessionService.resetNotification("yreport");
  }
  
  mreportsClick() {
    this.router.navigate(['reports/M']);
    this.sessionService.resetNotification("mreport");
  }
  
  mtreportsClick() {
    this.router.navigate(['reports/MT']);
    this.sessionService.resetNotification("mreport");
  }
  
  preportsClick() {
    this.router.navigate(['reports/P']);
    this.sessionService.resetNotification("preport");
  }
  
  ptreportsClick() {
    this.router.navigate(['reports/PT']);
    this.sessionService.resetNotification("ptreport");
  }

  dreportsClick() {
    this.router.navigate(['reports/D']);
    this.sessionService.resetNotification("dreport");
  }
  
  pdreportsClick() {
    this.router.navigate(['reports/PD']);
    this.sessionService.resetNotification("pdreport");
  }

  homeworkClick() {
    this.router.navigate(['testExams/Homework']);
    this.sessionService.resetNotification("homework");
  }

  noExcerciseClick() {
    this.router.navigate(['noExercise']);
    this.sessionService.resetNotification("noexercise");
  }

  outestClick() {
    this.router.navigate(['discipline/3']);
    this.sessionService.resetNotification("outest");
  }

  fightClick() {
    this.router.navigate(['discipline/7']);
    this.sessionService.resetNotification("fight");
  }

  diciplinaryClick() {
    this.router.navigate(['discipline/2']);
    this.sessionService.resetNotification("diciplinary");
  }

  latenessClick() {
    this.router.navigate(['discipline/1']);
    this.sessionService.resetNotification("lateness");
  }

  absenceClick() {
    this.router.navigate(['discipline/0']);
    this.sessionService.resetNotification("absence");
  }

  applauseClick() {
    this.router.navigate(['discipline/4']);
    this.sessionService.resetNotification("applause");
  }

  voteClick() {
    this.router.navigate(['testExams/multiVote']);
    this.sessionService.resetNotification("vote");
  }

  dexamClick() {
    this.router.navigate(['testExams/DExam']);
    this.sessionService.resetNotification("dexam");
  }

  examClick() {
    this.router.navigate(['testExams/Exam']);
    this.sessionService.resetNotification("exam");
  }
}
