import { Component, OnInit } from '@angular/core';
import { SessionData } from '../../models/common/session-data.model';
import { Router } from '@angular/router';
import { SessionService } from '../../services/session.service';

@Component({
  selector: 'app-app-menu-page',
  imports: [],
  templateUrl: './app-menu-page.component.html',
  styleUrl: './app-menu-page.component.less'
})
export class AppMenuPageComponent implements OnInit {
  data!: SessionData;

  constructor(private router: Router, 
    private sessionService: SessionService) { }
  
  ngOnInit() {
    this.data = this.sessionService.data;
  }

  groupsClick() {
    this.router.navigate(['app/groups']);
  }

  messagesClick() {
    this.router.navigate(['messages']);
  }
  
  yreportsClick() {
    this.router.navigate(['reports/R']);
  }
  
  mreportsClick() {
    this.router.navigate(['reports/M']);
  }
  
  mtreportsClick() {
    this.router.navigate(['reports/MT']);
  }
  
  preportsClick() {
    this.router.navigate(['reports/P']);
  }
  
  ptreportsClick() {
    this.router.navigate(['reports/PT']);
  }

  dreportsClick() {
    this.router.navigate(['reports/D']);
  }
  
  pdreportsClick() {
    this.router.navigate(['reports/PD']);
  }

  homeworkClick() {
    this.router.navigate(['testExams/Homework']);
  }

  noExcerciseClick() {
    this.router.navigate(['noExercise']);
  }

  outestClick() {
    this.router.navigate(['discipline/3']);
  }

  diciplinaryClick() {
    this.router.navigate(['discipline/2']);
  }

  latenessClick() {
    this.router.navigate(['discipline/1']);
  }

  absenceClick() {
    this.router.navigate(['discipline/0']);
  }

  applauseClick() {
    this.router.navigate(['discipline/4']);
  }

  voteClick() {
    this.router.navigate(['testExams/multiVote']);
  }

  dexamClick() {
    this.router.navigate(['testExams/DExam']);
  }

  examClick() {
    this.router.navigate(['testExams/Exam']);
  }
}
