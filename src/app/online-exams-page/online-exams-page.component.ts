import { AfterViewInit, Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NoItemFoundComponent } from "../templates/no-item-found/no-item-found.component";
import { WebService } from '../services/web.service';
import { DeviceService } from '../services/device.service';
import { Router } from '@angular/router';
import { ExamItem } from '../models/exam/exam-item.model';
import { UtilService } from '../services/util.service';
import { SessionService } from '../services/session.service';

@Component({
    selector: 'app-online-exam-page',
    templateUrl: './online-exams-page.component.html',
    styleUrl: './online-exams-page.component.html',
    imports: [CommonModule, NoItemFoundComponent]
})
export class OnlineExamsPageComponent implements AfterViewInit, OnChanges {
  @Input() type!: string;
  exams: Array<ExamItem> = [];
  screenmode: string = "";
  itemsreceived: boolean = false;
  etype: string = "آزمون";

  constructor(private router: Router, 
    private deviceService: DeviceService,
    private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService) {  }

  async ngOnChanges() {
    this.itemsreceived = false;
    this.exams = [];
    if (this.type === "multiVote") {
      this.etype = "نظرسنج";
    } else if (this.type === "Homework") {
        this.etype = "تکليف";
    }

    let response = await this.webService.getExams(this.type);
    if (response.entity) {
      const pdata = response.entity;

      for (let i = 0; i < pdata.length; i++) {
          const exam = pdata[i];
          this.exams.push(exam);
      }

    } else {
      this.utilService.modalAlert(response.message, "danger", false);
    }
    this.itemsreceived = true;
  }

  loadExam(exam: ExamItem) {
    const appVal = this.sessionService.data.app ? "1" : "";
    if (exam.status === "ACTIVE") {
        if (this.type === "DExam" || this.type === "Homework") {
          this.router.navigate(["dexam/1/" + exam.id + "_/" + exam.penalty + "/0"], { queryParams: { app: appVal}});
        } else {
          this.router.navigate(["exam/1/" + exam.id + "_/" + exam.penalty + "/0"], { queryParams: { app: appVal}});
        }
    }
    else if (exam.status === "PASSED") {
        if (this.type === "DExam" || this.type === "Homework") {
            this.router.navigate(["dexam/0/" + exam.id + "_/0/0"], { queryParams: { app: appVal}});
        } else {
            this.router.navigate(["exam/0/" + exam.id + "_/0/0"], { queryParams: { app: appVal}});
        }
    }
    else if (exam.status === "BEEN_ANSWERED") {
        if (this.type === "DExam" || this.type === "Homework") {
            this.router.navigate(["dexam/0/" + exam.id + "_" + exam.answers + "_" + exam.start + "_" + exam.end + "_" + exam.grade + "/0/0"], { queryParams: { app: appVal}});
        } else {
            this.router.navigate(["exam/0/" + exam.id + "_" + exam.answers + "_" + exam.start + "_" + exam.end + "_/0/0"], { queryParams: { app: appVal}});
        }
    }
    else if (exam.status === "AVAILABLE_ANSWER") {
        if (this.type === "DExam" || this.type === "Homework") {
            this.router.navigate(["dexam/0/" + exam.id + "_/0/0"], { queryParams: { app: appVal}});
        } else {
            this.router.navigate(["exam/0/" + exam.id + "_/0/0"], { queryParams: { app: appVal}});
        }
    }
  }
  
  ngAfterViewInit() {
    this.screenmode = this.deviceService.screenMode;
    this.sessionService.setPageVisibleColumns(true, false, false, true, false, false, true);
  }

  
  public linkTitle(exam: ExamItem): string {
    if (exam.status === "ACTIVE")
    {
        return (this.type === "Homework") ? "ارسال پاسخ" : "شروع";
    }
    else if (exam.status === "PASSED") return "غيرفعال";
    else if (exam.status === "BEEN_ANSWERED") return "مشاهده";
    else if (exam.status === "AVAILABLE_ANSWER") return "مشاهده";

    return "";
  }

}
