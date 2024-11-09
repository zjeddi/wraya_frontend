import { SecurityService } from './../services/security.service';
import { ExamInfo } from './../models/exam/exam-info.model';
import { ConstantService } from './../services/constant.service';
import { UtilService } from './../services/util.service';
import { Component, inject, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DateService } from '../services/date.service';
import { WebService } from '../services/web.service';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { FormsModule, NgForm } from '@angular/forms';
import { DeviceService } from '../services/device.service';
import { SessionService } from '../services/session.service';
import { NgxImageCompressService } from 'ngx-image-compress';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-online-dexam-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './online-dexam-page.component.html',
  styleUrl: './online-dexam-page.component.css'
})

export class OnlineDexamPageComponent implements OnChanges {

  modalService = inject(NgbModal);
  qfileUrl!: SafeUrl;

  @Input() intro!: string;
  @Input() id!: string;

  warningBox: boolean = false;
  confirmBox: boolean = false;
  warning: string = "";
  warningType: string = "";
  disableOptions: boolean = false;
  disableSubmit: boolean = false;
  showQuestionPanel: boolean = false;
  exam:ExamInfo = new ExamInfo();
  showOptionsPanel: boolean = false;
  msg: string = "";
  timerobj: any;
  reminderSpan: string = "";
  reminderSpanColor: string = "";
  answerTime: string = "";
  showQuestionsPanel: boolean = false;
  questionFileFrameHeight: string = "";
  screenMode: string = "";
  introduction: boolean = true;
  img1BeforeCompression: string = "";
  img1AfterCompression: string = "";
  img2BeforeCompression: string = "";
  img2AfterCompression: string = "";
  img3BeforeCompression: string = "";
  img3AfterCompression: string = "";
  img4BeforeCompression: string = "";
  img4AfterCompression: string = "";
  img5BeforeCompression: string = "";
  img5AfterCompression: string = "";
  img6BeforeCompression: string = "";
  img6AfterCompression: string = "";
  img7BeforeCompression: string = "";
  img7AfterCompression: string = "";
  img8BeforeCompression: string = "";
  img8AfterCompression: string = "";
  answerFilelink!: SafeUrl;

  constructor(private imageCompress: NgxImageCompressService,
    private sanitizer: DomSanitizer,
    private dateService: DateService,
    private securityService: SecurityService,
    private deviceService: DeviceService,
    private constantService: ConstantService, 
    private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService
    ) {  }

  async startExam() {
    this.introduction = false;
    await this.webService.getExam(this.id).subscribe(
      response => {
            var pdata = response.entity;

            this.exam.examId = pdata.examId;
            this.exam.status = pdata.status;
            this.exam.type = pdata.type;

            if (this.exam.status === "Invalid") {
              this.showQuestionPanel = false;
              this.showOptionsPanel = false;
              if (this.exam.type === "DExam") {
                  this.msg = "چنين آزمونی وجود ندارد";
              } else if (this.exam.type === "Homework") {
                  this.msg = "چنين تکليفی وجود ندارد";
              }
              return;
            }
            else if (this.exam.status === "Inactive") {
              this.showQuestionPanel = false;
              this.showOptionsPanel = false;
              if (this.exam.type === "DExam") {
                this.msg = "آزمون فعال نيست";
              } else if (this.exam.type === "Homework") {
                this.msg = "گزينه ارسال تکليف فعال نيست";
              }
              return;
            }
            else {
              this.exam.title = pdata.title;
              this.showQuestionPanel = true;
              this.showQuestionsPanel = true;

              if (pdata.answerFile) {
                  this.exam.answerFile = decodeURIComponent(pdata.answerFile);
                  this.exam.answerFile = this.utilService.getFilePath("../T/" + this.sessionService.data.config.tprefix + "/" + this.exam.answerFile);
              }

              this.exam.questionFileType = pdata.questionFileType;
              this.exam.questionFile = decodeURIComponent(pdata.questionFile);
              if (this.exam.questionFileType === "pdf") {
                var pdfLink = "../../T/" + this.sessionService.data.config.tprefix + "/" + this.exam.questionFile;
                this.exam.questionFile = this.utilService.getFilePath("../Scripts/ViewerJS_v2/viewer.html?file=" + pdfLink);
              } else {
                this.exam.questionFile = this.utilService.getFilePath("../T/" + this.sessionService.data.config.tprefix + "/" + this.exam.questionFile);
              }
              this.qfileUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.exam.questionFile);

              this.showOptionsPanel = true;

              if (this.exam.status === "AlreadySubmitted") {
                this.showQuestionPanel = false;
                this.exam.sanswers = pdata.sanswers;
                  this.exam.grade = pdata.grade;
                    if (pdata.submitDate) {
                      this.exam.submitDate = pdata.submitDate;
                    }
                    if (pdata.answerTime) {
                      this.answerTime = this.dateService.adornTime(pdata.answerTime);
                    }
                    this.disableOptionsPanel();
                    this.exam.feedback = pdata.feedback;
                }
                else if (this.exam.answerFile) {
                  this.showQuestionPanel = false;
                  this.disableOptionsPanel();
                }
                else {
                    this.exam.comment = this.securityService.decode_b64(pdata.comment);
                    this.exam.time = pdata.ttime;
                    this.exam.timeToAnswer = this.exam.time;
                    this.exam.start = pdata.start;
                    this.exam.clientTime = Date.now();

                    if (this.exam.type === "DExam") {
                        this.startCounter();
                    }
                }
            }
        });
  }  

  closeConfirmBox() {
    this.confirmBox = false;
  }

  closeWarningBox() {
    this.warningBox = false;
  }

  async submitAnswers() {
    window.clearTimeout(this.timerobj);
    this.exam.examId = this.id;
    this.exam.answerimage1 = this.img1AfterCompression;
    this.exam.answerimage2 = this.img2AfterCompression;
    this.exam.answerimage3 = this.img3AfterCompression;
    this.exam.answerimage4 = this.img4AfterCompression;
    this.exam.answerimage5 = this.img5AfterCompression;
    this.exam.answerimage6 = this.img6AfterCompression;
    this.exam.answerimage7 = this.img7AfterCompression;
    this.exam.answerimage8 = this.img8AfterCompression;
    this.confirmBox = false;
    this.warningBox = true;
    this.disableOptionsPanel();

    this.warning = "لطفا منتظر بمانيد.";
    this.warningType = "waiting";
    

    await this.webService.postDExamAnswers(this.exam, this.constantService.urls.resourceUri).subscribe(
        response => {
            var pdata = response.entity;

            if (pdata.error) {
                this.confirmBox = false;
                this.warningBox = true;
                this.warningType = "danger";
                this.warning = pdata.error;
            } else {
                this.warning = "پاسخهای شما با موفقيت ارسال شدند";
                this.warningType = "success";
            }
        }
    );
  }

  openConfirmBox() {
    const hasAnswer = (this.img1AfterCompression || this.img2AfterCompression || this.img3AfterCompression || this.img4AfterCompression ||
      this.img5AfterCompression || this.img6AfterCompression || this.img7AfterCompression || this.img8AfterCompression);

    window.scrollTo({ top: 0, behavior: "smooth" });

    if (!hasAnswer && !this.disableOptions) {
        this.confirmBox = false;
        this.warningBox = true;
        this.warningType = "warning";
        this.warning = "ابتدا پاسخها را وارد نماييد";
        return;
    }

    this.confirmBox = true;
};

showUserAnswers(answerModal: any) {
  const link = this.utilService.getFilePath("../T/" + this.sessionService.data.config.tprefix + "/Exam/" + this.exam.examId + "/" + this.exam.sanswers + "?ct=" + Date.now());
  this.answerFilelink = this.sanitizer.bypassSecurityTrustResourceUrl(link);
  this.modalService.open(answerModal, { size: 'lg' });
};

showQuestions() {
  this.showQuestionPanel = true;
  this.showQuestionsPanel = true;
};

showExamAnswers(answerModal: any) {
  const link = this.utilService.getFilePath("../T/" + this.sessionService.data.config.tprefix + "/Exam/" + this.exam.answerFile + "?ct=" + Date.now());
  this.answerFilelink = this.sanitizer.bypassSecurityTrustResourceUrl(link);
  this.modalService.open(answerModal, { size: 'lg' });
};

deleteAnswerImage(index: string) {
  if (index === '1') {
    this.img1AfterCompression = "";
  } else if (index === '2') {
    this.img2AfterCompression = "";
  } else if (index === '3') {
    this.img3AfterCompression = "";
  } else if (index === '4') {
    this.img4AfterCompression = "";
  } else if (index === '5') {
    this.img5AfterCompression = "";
  } else if (index === '6') {
    this.img6AfterCompression = "";
  } else if (index === '7') {
    this.img7AfterCompression = "";
  } else if (index === '8') {
    this.img8AfterCompression = "";
  }
}

disableOptionsPanel() {
    this.disableOptions = true;
    this.disableSubmit = true;
};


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
              this.warning = "وقت شما به اتمام رسيده است. لطفا پاسخها را ارسال کنيد";
          }
        } catch (e) {
          this.timerobj = setTimeout(() => {this.startCounter(); }, 1000);
        }
    }
  }

  ngOnChanges() {
    this.screenMode = this.deviceService.screenMode;
    if (this.screenMode === "xs") {
      this.questionFileFrameHeight = "400px";
    } else if (this.screenMode === "s") {
      this.questionFileFrameHeight = "600px";
    } else {
      this.questionFileFrameHeight = "900px";
    }

    this.utilService.setPageVisibleColumns(false, false, true, false, false);

    if (this.intro === "0") {
      this.introduction = false;
      this.startExam();
    }
  }

  compressFile(index: number) {
    this.imageCompress.uploadFile().then(({image, orientation}) => {
      if (index == 1) {
        this.img1BeforeCompression = image;
      } else if (index == 2) {
        this.img2BeforeCompression = image;
      } else if (index == 3) {
        this.img3BeforeCompression = image;
      } else if (index == 4) {
        this.img4BeforeCompression = image;
      } else if (index == 5) {
        this.img5BeforeCompression = image;
      } else if (index == 6) {
        this.img6BeforeCompression = image;
      } else if (index == 7) {
        this.img7BeforeCompression = image;
      } else if (index == 8) {
        this.img8BeforeCompression = image;
      }
      const iqlty = this.constantService.images.exam.quality;
      const maxw = this.constantService.images.exam.maxwidth;
      const maxh = this.constantService.images.exam.maxheight;
      this.imageCompress
          .compressFile(image, orientation, iqlty, iqlty, maxw, maxh)
          .then(compressedImage => {
            if (index == 1) {
              this.img1AfterCompression = compressedImage;
            } else if (index == 2) {
              this.img2AfterCompression = compressedImage;
            } else if (index == 3) {
              this.img3AfterCompression = compressedImage;
            } else if (index == 4) {
              this.img4AfterCompression = compressedImage;
            } else if (index == 5) {
              this.img5AfterCompression = compressedImage;
            } else if (index == 6) {
              this.img6AfterCompression = compressedImage;
            } else if (index == 7) {
              this.img7AfterCompression = compressedImage;
            } else if (index == 8) {
              this.img8AfterCompression = compressedImage;
            }
          });
    });
  }
}
