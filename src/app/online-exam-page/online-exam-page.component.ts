import { ConstantService } from './../services/constant.service';
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExamInfo } from '../models/exam/exam-info.model';
import { WebService } from '../services/web.service';
import { DateService } from '../services/date.service';

@Component({
  selector: 'app-online-exam-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './online-exam-page.component.html',
  styles: ``
})
export class OnlineExamPageComponent {
  @Input() penalty!: boolean;
  introduction: boolean = true;
  disableOptions: boolean = false;
  disableSubmit: boolean = false;
  showQuestionsPanel: boolean = false;
  exam: ExamInfo = new ExamInfo();
  confirmBox: boolean = false;
  warningBox: boolean = false;
  warning: string = "";
  warningType: string = "";

  constructor(private dateService: DateService,
    private constantService: ConstantService, 
    private webService: WebService
    ) {  }

  /*submitAnswers() {
    this.warningBox = true;
    this.disableOptionsPanel();
    $timeout.cancel(this.exam.timerobj);

    this.warning = "لطفا منتظر بمانيد.";
    this.warningType = "waiting";

    $http({
        method: "POST",
        url: utilProvider.getUrl("Ajax", "Function=SubmitExamAnswersV2", "wt=" + this.exam.wt, "", "", "", ""),
        headers: { "Content-Type": "multipart/mixed", "wt": this.exam.wt },
        transformRequest: function (data) {
            var formData = new FormData();

            formData.append("examId", this.exam.ID);
            formData.append("startTime", this.exam.startTime);

            var answer = "";
            for (var i = 1; i <= this.exam.Questions.length; i++) {
                if (this.exam.Questions[i - 1].val) {
                    answer += this.exam.Questions[i - 1].val;
                } else {
                    answer += "0";
                }
            }
            formData.append("answer", answer);

            return formData;
        }
    }).
    then(function (response) {
        var pdata = response.data.entity;

        if (pdata.error) {
            this.confirmBox = false;
            this.warningBox = true;
            this.warningType = "danger";
            this.warning = pdata.error;
        } else {
            this.confirmBox = false;
            this.warningBox = true;
            this.getTExamSummary(pdata);
            this.warningType = "success";
            this.warning = "پاسخهای شما با موفقيت ارسال شدند";
        }
    }).
    catch(function (response) {
        this.confirmBox = false;
        this.warningBox = false;
        this.warningType = "danger";
        utilProvider.processErrorResponse(response, true);
    });  
  }

  starexam() {
    throw new Error('Method not implemented.');
  }

  markOptionRow(row: number, mark: string) {
    this.exam.questions[row - 1].bgcolor = (mark === '0') ? "white" : "#eeeeee";
  }

  $getTExamSummary(pdata: any) {
    if (pdata.g) {
      this.exam.grade = parseFloat(pdata.g).toFixed(0);
    }
    if (pdata.t) {
      this.exam.t = pdata.t;
    }
    if (pdata.f) {
      this.exam.f = pdata.f;
    }
    if (pdata.n) {
      this.exam.n = pdata.n;
    }
    if (pdata.submitDate) {
      this.exam.submitDate = pdata.submitDate;
    }
    if (pdata.answerTime) {
      this.exam.answerTime = this.dateService.adornTime(pdata.answerTime);
    }
    if (pdata.titems) {
        let titems = pdata.titems.split(',');
        for (let i = 0; i < titems.length; i++) {
            let optioni = parseInt(titems[i]) - 1;
            this.exam.questions[optioni].bgcolor = this.constantService.colors.successBgColor;
            this.exam.questions[optioni].answered = true;
        }
    }
    if (pdata.fitems) {
        var fitems = pdata.fitems.split(',');
        for (let ii = 0; ii < fitems.length; ii++) {
            let optionii = parseInt(fitems[ii]) - 1;
            this.exam.questions[optionii].bgcolor = this.constantService.colors.errorBgColor;
            this.exam.questions[optionii].answered = false;
        }
    }
    if (pdata.tlist) {
        let tlist = pdata.tlist;
        for (let iii = 0; iii < tlist.length; iii++) {
          this.exam.questions[iii].TAnswer = parseInt(tlist[iii]);
        }
    }
  }

  disableOptionsPanel() {
    this.disableOptions = true;
    this.disableSubmit = true;
  }

  closeConfirmBox() {
    this.confirmBox = false;
  }

  closeWarningBox() {
    this.warningBox = false;
  }

  openConfirmBox() {
    window.scrollTo({ top: 0, behavior: "smooth" });
    this.confirmBox = true;
  }

  showQuestions() {
    this.showQuestionsPanel = true;
  }

  startCounter() {
    this.showQuestionsPanel = true;
    let ctime = Date.now();
    if (ctime < this.exam.lastRecordedTime) {
        $timeout.cancel(this.exam.timerobj);
        this.disableOptions = true;
        this.confirmBox = false;
        this.warningBox = true;
        this.warning = "زمان سيستم شما تغيير کرده است. به همين دليل شما بايد پاسخها را ارسال کنيد";
    } else {
        this.exam.lastRecordedTime = ctime;
        let elapsed = (ctime - this.exam.clientTime) / 1000;
        let seconds = parseInt(this.exam.time) - elapsed;
        let continueCount = true;
        if (seconds < 0) {
            continueCount = false;
            seconds = 0;
        }
        try {
            this.exam.progress = parseInt(seconds * 100 / this.exam.timeToAnswer);
            this.exam.reminderSpan = this.dateService.adornTime(seconds);

            if (this.disableSubmit) {
                return;
            }

            if (continueCount) {
                this.exam.spanedTime = parseInt(this.exam.spanedTime) + 1;
                this.exam.timerobj = $timeout(function () { this.startCounter(); }, 1000);
            } else {
                $timeout.cancel(this.exam.timerobj);
                this.disableOptions = true;
                this.confirmBox = false;
                this.warningBox = true;
                this.warning = "وقت شما به اتمام رسيده است. لطفا پاسخها را ارسال کنيد";
            }
        } catch (e) {
            this.exam.timerobj = $timeout(function () { this.startCounter(); }, 1000);
        }
    }
  }*/

}
