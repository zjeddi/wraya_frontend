import { AfterViewInit, Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NoItemFoundComponent } from "../templates/no-item-found/no-item-found.component";
import { WebService } from '../services/web.service';
import { AuthService } from '../services/auth.service';
import { DeviceService } from '../services/device.service';
import { Router } from '@angular/router';
import { ExamItem } from '../models/exam/exam-item.model';
import { UtilService } from '../services/util.service';

@Component({
    selector: 'app-online-exam-page',
    standalone: true,
    templateUrl: './online-exams-page.component.html',
    styles: ``,
    imports: [CommonModule, NoItemFoundComponent]
})
export class OnlineExamsPageComponent implements AfterViewInit, OnChanges {
  @Input() type!: string;
  exams: Array<ExamItem> = [];
  screenmode: string = "";
  examsreceived: boolean = false;

  constructor(private router: Router, 
    private deviceService: DeviceService,
    private authService: AuthService,
    private utilService: UtilService,
    private webService: WebService
    ) {  }

  async ngOnChanges() {
    await this.webService.getExams(this.type).subscribe(
      response => {
        let pdata = response.entity;

        for (let i = 0; i < pdata.length; i++) {
            let exam = pdata[i];
            this.exams.push(exam);
        }

        this.examsreceived = true;
    });
  }

  loadExam(eindex: number) {
    var exam = this.exams[eindex];
    if (exam.status === "ACTIVE") {
        if (this.type === "DExam" || this.type === "Homework") {
          this.router.navigate(["TestDExam/1/" + exam.id + "_/" + exam.penalty + "/0"]);
        } else {
          this.router.navigate(["TestExam/1/" + exam.id + "_/" + exam.penalty + "/0"]);
        }
    }
    else if (exam.status === "PASSED") {
        if (this.type === "DExam" || this.type === "Homework") {
            this.router.navigate(["TestDExam/0/" + exam.id + "_/0/0"]);
        } else {
            this.router.navigate(["TestExam/0/" + exam.id + "_/0/0"]);
        }
    }
    else if (exam.status === "BEEN_ANSWERED") {
        if (this.type === "DExam" || this.type === "Homework") {
            this.router.navigate(["TestDExam/0/" + exam.id + "_" + exam.answers + "_" + exam.start + "_" + exam.end + "_" + exam.grade + "/0/0"]);
        } else {
            this.router.navigate(["TestExam/0/" + exam.id + "_" + exam.answers + "_" + exam.start + "_" + exam.end + "_/0/0"]);
        }
    }
    else if (exam.status === "AVAILABLE_ANSWER") {
        if (this.type === "DExam" || this.type === "Homework") {
            this.router.navigate(["TestDExam/0/" + exam.id + "_/0/0"]);
        } else {
            this.router.navigate(["TestExam/0/" + exam.id + "_/0/0"]);
        }
    }
  }
  
  ngAfterViewInit() {
    this.screenmode = this.deviceService.screenMode;
    this.utilService.setPageVisibleColumns(false, false, true, false, false);
  }
}
