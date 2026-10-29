import { DeviceService } from '../../services/device.service';
import { SecurityService } from '../../services/security.service';
import { SessionService } from '../../services/session.service';
import { UtilService } from '../../services/util.service';
import { ConstantService } from '../../services/constant.service';
import { WebService } from '../../services/web.service';
import { DateService } from '../../services/date.service';
import { Component, Input, OnChanges } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ExamInfo } from '../../models/exam/exam-info.model';
import { SafeUrl } from '@angular/platform-browser';
import { DisableRightClickDirective } from '../../services/directives/disable-right-click.directive';
import { IconsModule } from '../../templates/icons/icons.module';

@Component({
    selector: 'online-exam-page',
    imports: [
      FormsModule,
      DisableRightClickDirective,
      IconsModule
    ],
    templateUrl: './online-exam-page.component.html',
    styleUrl: './online-exam-page.component.css'
})
export class OnlineExamPageComponent implements OnChanges {
  exam: ExamInfo = new ExamInfo();
  qfileUrl!: SafeUrl;

  @Input() penalty!: string;
  @Input() emptynotallowed!: string;
  @Input() intro!: string;
  @Input() id!: string;

  introduction: boolean = true;
  disableOptions: boolean = false;
  disableSubmit: boolean = false;
  showQuestionsPanel: boolean = false;
  confirmBox: boolean = false;
  warningBox: boolean = false;
  warning: string = "";
  warningType: string = "";
  screenMode: string = "";
  showQuestionPanel: boolean = false;
  showOptionsPanel: boolean = false;
  msg!: string;
  timerobj: any;
  reminderSpan: string = "";
  reminderSpanColor: string = "";
  answerTime: string = "";
  questionFileFrameHeight: string = "";
  app: boolean = false;
  answer: string = "";

  constructor(private dateService: DateService,
    private deviceService: DeviceService,
    private constantService: ConstantService, 
    private utilService: UtilService,
    private sessionService: SessionService,
    private securityService: SecurityService,
    private webService: WebService
    ) {  }

  async submitAnswers() {
    this.exam.examId = this.id;
    this.warningBox = true;
    this.disableOptionsPanel();
    window.clearTimeout(this.timerobj);

    this.warning = "لطفا منتظر بمانيد.";
    this.warningType = "waiting";

    const response = await this.webService.postExamAnswers(this.exam, this.answer);
    if (response.entity) {
      try
      {
        const pdata = response.entity;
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
            this.warning = this.constantService.messages.answerSubmitted;
        }
      }
      catch {
        await this.utilService.alertError();
      }
    } else {
      await this.utilService.modalError(response.message, "danger", false);
    }
  }

  async startExam() {
    this.introduction = false;
    const response = await this.webService.getExam(this.id);
    if (response.entity) {
      const pdata = response.entity;

      this.exam.status = pdata.status;
      if (this.exam.status === "Invalid") {
        this.showQuestionPanel = false;
        this.showOptionsPanel = false;
        this.msg = this.constantService.messages.invalidExam;
      }
      else if (this.exam.status === "Inactive") {
        this.showQuestionPanel = false;
        this.showOptionsPanel = false;
        this.msg = this.constantService.messages.inactiveExam;
      }
      else {
        this.showQuestionPanel = true;
        this.showOptionsPanel = true;

        this.exam.title = pdata.title;
        this.exam.type = pdata.type;
        if (this.exam.type !== "multiVote" && pdata.answerFile) {
          const answerFile = decodeURIComponent(pdata.answerFile);
          this.exam.answerFile = this.sessionService.getStgPath(answerFile, "exam", "");
          //this.exam.answerFile = this.utilService.getFilePath("../T/" + this.sessionService.data.config.tp + "/" + answerFile);
        }

        this.exam.questionFileType = pdata.questionFileType;
        this.exam.questionFile = decodeURIComponent(pdata.questionFile);
        this.exam.questionFile = this.sessionService.getStgPath(this.exam.questionFile, "exam", "");
        /*if (this.exam.questionFileType === "pdf") {
          this.exam.questionFile = this.sessionService.getStgPath(this.exam.questionFile, "exam", "");
          //let pdfLink = "../../T/" + this.sessionService.data.config.tp + "/" + this.exam.questionFile;
          //this.exam.questionFile = this.utilService.getFilePath("../Scripts/ViewerJS_v2/viewer.html?file=" + pdfLink);
        } else {
          this.exam.questionFile = this.utilService.getFilePath("../T/" + this.sessionService.data.config.tp + "/" + this.exam.questionFile);
        }*/

        //this.qfileUrl = this.securityService.getSafeUrl(this.utilService.getFilePath("../Scripts/ViewerJS/viewer.html?file=" + this.exam.questionFile));
        this.qfileUrl = this.securityService.getSafeUrl("https://stg1.webthinker.net/scripts/viewerjs/index.html#" + this.exam.questionFile);
        
        const questions = parseInt(pdata.questions);
        const options = parseInt(pdata.options);
        for (let i = 1; i <= questions; i++) {
          this.exam.questions.push({ num: i, bgcolor: "white", val: "0", tag: "T" + i.toString(), TAnswer: -1 });
        }
        for (let ii = 1; ii <= options; ii++) {
          this.exam.options.push(ii);
        }

        if (this.exam.status === "AlreadySubmitted") {
          this.getTExamSummary(pdata);
          this.disableOptionsPanel();
          let alist = pdata.sanswers.split('');
          for (let iii = 0; iii < alist.length; iii++) {
            this.exam.questions[iii].val = parseInt(alist[iii]);
          }
        }
        else if (this.exam.answerFile) {
          this.disableOptionsPanel();
        }
        else {
          this.exam.comment = this.securityService.decode_b64(pdata.comment);
          this.exam.time = parseInt(pdata.ttime);
          this.exam.start = pdata.start;
          this.exam.clientTime = Date.now();
          this.startCounter();
        }
      }
    } else {
      await this.utilService.modalError(response.message, "danger", false);
    }
  }

  markOptionRow(row: number, mark: string) {
    this.exam.questions[row - 1].bgcolor = (mark === '0') ? "white" : "#eeeeee";
  }

  getTExamSummary(pdata: any) {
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
      this.answerTime = this.dateService.adornTime(pdata.answerTime);
    }
    if (pdata.titems) {
        const titems = pdata.titems.split(',');
        for (let i = 0; i < titems.length; i++) {
            let optioni = parseInt(titems[i]) - 1;
            this.exam.questions[optioni].bgcolor = this.constantService.colors.successBgColor;
            this.exam.questions[optioni].answered = true;
        }
    }
    if (pdata.fitems) {
        const fitems = pdata.fitems.split(',');
        for (let ii = 0; ii < fitems.length; ii++) {
            let optionii = parseInt(fitems[ii]) - 1;
            this.exam.questions[optionii].bgcolor = this.constantService.colors.errorBgColor;
            this.exam.questions[optionii].answered = false;
        }
    }
    if (pdata.tlist) {
        const tlist = pdata.tlist;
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

  async openConfirmBox() {
    this.answer = "";
    for (let i = 1; i <= this.exam.questions.length; i++) {
        if (this.exam.questions[i - 1].val) {
          this.answer += this.exam.questions[i - 1].val;
        } else {
          this.answer += "0";
        }
    }
    if ((this.emptynotallowed === '1') && (this.answer.indexOf('0') >= 0)) {
      await this.utilService.modalAlert("پاسخ تمام سوالات را بايد ارسال نماييد", "danger", false);
    } else {
      window.scrollTo(0, 1);
      this.confirmBox = true;
    }
  }

  showQuestions() {
    this.showQuestionsPanel = true;
  }

  startCounter() {
    this.showQuestionsPanel = true;
    let ctime = Date.now();
    if (ctime < this.exam.lastRecordedTime) {
        window.clearTimeout(this.timerobj);
        this.disableOptions = true;
        this.confirmBox = false;
        this.warningBox = true;
        this.warningType = "warning";
        this.warning = "زمان سيستم شما تغيير کرده است. به همين دليل شما بايد پاسخها را ارسال کنيد";
    } else {
        this.exam.lastRecordedTime = ctime;
        let elapsed = (ctime - this.exam.clientTime) / 1000;
        let seconds = this.exam.time - elapsed;
        let continueCount = true;
        if (seconds < 0) {
            continueCount = false;
            seconds = 0;
        }
        try {
            this.reminderSpan = this.dateService.adornTime(seconds);
            this.reminderSpanColor = (seconds < 300) ? "red" : "black";

            if (this.disableSubmit) {
                return;
            }

            if (continueCount) {
                this.exam.spanedTime = this.exam.spanedTime + 1;
                this.timerobj = setTimeout(() => {this.startCounter(); }, 1000);
            } else {
              window.clearTimeout(this.timerobj);
                this.disableOptions = true;
                this.confirmBox = false;
                this.warningBox = true;
                this.warningType = "warning";
                this.warning = this.constantService.messages.answerTimePassed;
            }
        } catch (e) {
            this.timerobj = setTimeout(() => {this.startCounter(); }, 1000);
        }
    }
  }

  ngOnChanges() {
    this.screenMode = this.deviceService.screenMode;
    if (this.screenMode === "xs") {
      this.questionFileFrameHeight = "500px";
    } else if (this.screenMode === "s") {
      this.questionFileFrameHeight = "700px";
    } else {
      this.questionFileFrameHeight = "900px";
    }

    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true);

    this.app = this.sessionService.data.app;
    if (this.intro === "0") {
      this.introduction = false;
      this.startExam();
    }
  }

setQuestionOption(
    event: Event,
    question: any,
    option: any
): void {
    const input = event.target as HTMLInputElement;

    if (input.checked) {
        // Select this option; all other options become unchecked.
        question.val = option;
        this.markOptionRow(question.num, '1');
    } else {
        // Allow the user to unselect the current option.
        question.val = null;
        this.markOptionRow(question.num, '0');
    }
}}
