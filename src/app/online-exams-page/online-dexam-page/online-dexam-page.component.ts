import { ImageService } from '../../services/image.service';
import { SecurityService } from '../../services/security.service';
import { ExamInfo } from '../../models/exam/exam-info.model';
import { ConstantService } from '../../services/constant.service';
import { UtilService } from '../../services/util.service';
import { Component, ElementRef, Input, OnChanges, OnDestroy, ViewChild, signal } from '@angular/core';
import { DateService } from '../../services/date.service';
import { WebService } from '../../services/web.service';
import { FormsModule, NgForm } from '@angular/forms';
import { DeviceService } from '../../services/device.service';
import { SessionService } from '../../services/session.service';
import { NgxImageCompressService } from 'ngx-image-compress';
import { SafeUrl } from '@angular/platform-browser';
import { IconsModule } from '../../shared/icons/icons.module';
import { createCornerEditor } from 'scanic';
import type { CornerEditor, CornerPoints } from 'scanic';
import { HtmBoxComponent } from "../../shared/htm-box/htm-box.component";

@Component({
    selector: 'online-dexam-page',
    imports: [
    FormsModule,
    IconsModule,
    HtmBoxComponent
],
    templateUrl: './online-dexam-page.component.html',
    styleUrl: './online-dexam-page.component.css'
})

export class OnlineDexamPageComponent implements OnChanges, OnDestroy {

  @Input() intro!: string;
  @Input() id!: string;

  exam:ExamInfo = new ExamInfo();
  qfileUrl!: SafeUrl;

  warningBox: boolean = false;
  confirmBox: boolean = false;
  warning: string = "";
  warningType: string = "";
  disableOptions: boolean = false;
  disableSubmit: boolean = false;
  showQuestionPanel: boolean = false;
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
  app: boolean = false;
  processing = signal(false);
  editingCorners = signal(false);

  @ViewChild('cornerHost', { static: true }) cornerHost!: ElementRef<HTMLDivElement>;
  private cornerEditor?: CornerEditor;

  constructor(private imageCompress: NgxImageCompressService,
    private dateService: DateService,
    private securityService: SecurityService,
    private deviceService: DeviceService,
    private constantService: ConstantService,
    private imageService: ImageService,  
    private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService
    ) {  }

  async startExam() {
    this.introduction = false;
    const response = await this.webService.getExam(this.id);
    if (response.entity) {
      const pdata = response.entity;

      this.exam.examId = pdata.examId;
      this.exam.status = pdata.status;
      this.exam.type = pdata.type;
      this.exam.answernotrequired = pdata.answernotrequired;

      if (this.exam.status === "Invalid") {
        this.showQuestionPanel = false;
        this.showOptionsPanel = false;
        if (this.exam.type === "DExam") {
            this.msg = this.constantService.messages.invalidExam;
        } else if (this.exam.type === "Homework") {
            this.msg = "چنين تکليفی وجود ندارد";
        }
        return;
      }
      else if (this.exam.status === "Inactive" || this.exam.status === "Timeout") {
        this.showQuestionPanel = false;
        this.showOptionsPanel = false;
        if (this.exam.type === "DExam") {
          this.msg = this.exam.status === "Inactive" ? this.constantService.messages.inactiveExam : this.constantService.messages.timeouExam;
        } else if (this.exam.type === "Homework") {
          this.msg = "گزينه ارسال تکليف فعال نيست";
        }
        return;
      } else {
        this.exam.title = pdata.title;
        this.showQuestionPanel = true;
        this.showQuestionsPanel = true;

        if (pdata.answerFile) {
          const answerFile = decodeURIComponent(pdata.answerFile);
          this.exam.answerFile = this.sessionService.getStgPath(answerFile, "exam", "");
        }

        this.exam.questionFileType = pdata.questionFileType;
        this.exam.questionFile = decodeURIComponent(pdata.questionFile);
        this.exam.questionFile = this.sessionService.getStgPath(this.exam.questionFile, "exam", "");
        this.exam.comment = this.utilService.nextlinetoBR(pdata.comment);

        const hide = this.exam.hideQuestionDownload ? "0" : "1";
        this.qfileUrl = this.securityService.getSafeUrl(
            "https://stg1.webthinker.net/scripts/viewerjs_v1/viewer.html?download=" + hide +
            "&print=" + hide +
            "&bookmark=" + hide +
            "&file=" + encodeURIComponent(this.exam.questionFile)
        );
        //this.qfileUrl = this.securityService.getSafeUrl("https://stg1.webthinker.net/scripts/viewerjs/index.html#" + this.exam.questionFile);

        this.showOptionsPanel = !this.exam.answernotrequired;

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
              this.exam.time = pdata.ttime;
              this.exam.timeToAnswer = this.exam.time;
              this.exam.start = pdata.start;
              this.exam.clientTime = Date.now();
              this.exam.hideQuestionDownload = pdata.hideQuestionDownload;

              if (this.exam.type === "DExam") {
                  this.startCounter();
              }
          }
        }
      } else {
        await this.utilService.modalError(response.message, "danger", false);
      }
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
    

    const response = await this.webService.postDExamAnswers(this.exam, this.constantService.urls.resourceUri);
    if (response.entity) {
            const pdata = response.entity;

            if (pdata.error) {
                this.confirmBox = false;
                this.warningBox = true;
                this.warningType = "danger";
                this.warning = pdata.error;
            } else {
                this.warning = this.constantService.messages.answerSubmitted;
                this.warningType = "success";
            }
    } else {
      await this.utilService.modalError(response.message, "danger", false);
    }
  }

  openConfirmBox() {
    const hasAnswer = (this.img1AfterCompression || this.img2AfterCompression || this.img3AfterCompression || this.img4AfterCompression ||
      this.img5AfterCompression || this.img6AfterCompression || this.img7AfterCompression || this.img8AfterCompression);

    window.scrollTo(0, 1);

    if (!hasAnswer && !this.disableOptions) {
        this.confirmBox = false;
        this.warningBox = true;
        this.warningType = "warning";
        this.warning = "ابتدا پاسخها را وارد نماييد";
        return;
    }

    this.confirmBox = true;
};

async showAnswers(type: string) {
  let ltitle = "";
  let link = "";
  if (type === 'user') {
    ltitle = "پاسخهای شما";
    link = this.sessionService.getStgPath(this.exam.sanswers + "?ct=" + Date.now(), "exam/" + this.exam.examId, "");
    //link = this.utilService.getFilePath("../T/" + this.sessionService.data.config.tp + "/Exam/" + this.exam.examId + "/" + this.exam.sanswers + "?ct=" + Date.now())
  }
  if (!this.sessionService.data.app && (this.screenMode === 'xs')) {
    window.open(link);
  } else {
    await this.utilService.modalUrl(ltitle, link, "xl");
  }
};

showQuestions() {
  this.showQuestionPanel = true;
  this.showQuestionsPanel = true;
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
      this.questionFileFrameHeight = "400px";
    } else if (this.screenMode === "s") {
      this.questionFileFrameHeight = "600px";
    } else {
      this.questionFileFrameHeight = "900px";
    }

    this.sessionService.setPageVisibleColumns(true, false, true, false, true, true, true);
    this.app = this.sessionService.data.app;

    // Load the AI model early so the first photo is processed faster.
    this.imageService.preload();

    if (this.intro === "0") {
      this.introduction = false;
      this.startExam();
    }
  }


  async compressFile(index: number) {
    if (this.processing() || this.editingCorners()) {
      return;
    }

    try {
      const { image } = await this.imageCompress.uploadFile();

      const base64Length = image.length - image.indexOf(',') - 1;
      const imageSizeMB = (base64Length * 3 / 4) / (1024 * 1024);

      const ilimit = this.constantService.images.exam.sizelimit;

      if (imageSizeMB > ilimit) {
        alert(`حجم تصویر بیش از حد مجاز است! (${imageSizeMB.toFixed(2)} MB)`);
        return;
      }

      await this.processPage(index, image, false);

    } catch (error) {
      this.showProcessingError(error);
    } finally {
      this.processing.set(false);
    }
  }

  /** Reopens the corner editor on the original photo of a page. */
  async editCorners(index: number) {
    const image: string = (this as any)[`img${index}BeforeCompression`];

    if (!image || this.processing() || this.editingCorners()) {
      return;
    }

    try {
      await this.processPage(index, image, true);
    } catch (error) {
      this.showProcessingError(error);
    } finally {
      this.processing.set(false);
    }
  }

  private async processPage(index: number, image: string, alwaysAsk: boolean) {
    // 1. Find the paper.
    await this.showSpinner();
    const photo = await this.imageService.loadImage(image);
    const detected = await this.imageService.detectCorners(photo);
    let corners: CornerPoints | null = detected.corners;

    // 2. Ask the student only when the result is doubtful.
    if (alwaysAsk || !detected.confident) {
      this.processing.set(false);
      corners = await this.adjustCorners(photo, detected.corners);
      if (!corners) {
        return;   // cancelled: the previous image of this page is kept
      }
      await this.showSpinner();
    }

    // 3. Cut out the page, then compress it.
    const croppedImage = await this.imageService.extractPage(photo, corners);

    const iqlty = this.constantService.images.exam.quality;
    const maxw = this.constantService.images.exam.maxwidth;
    const maxh = this.constantService.images.exam.maxheight;

    const compressedImage = await this.imageCompress.compressFile(
      croppedImage, 1, 100, iqlty, maxw, maxh
    );

    (this as any)[`img${index}BeforeCompression`] = image;
    (this as any)[`img${index}AfterCompression`] = compressedImage;
  }

  private showProcessingError(error: unknown) {
    console.error('Image processing failed:', error);
    alert('پردازش تصویر انجام نشد. لطفا دوباره تلاش کنيد.');
  }

  /** Waits until the browser has drawn the latest screen changes. */
  private nextFrame(): Promise<void> {
    return new Promise<void>(resolve => requestAnimationFrame(() => setTimeout(resolve)));
  }

  private async showSpinner() {
    this.processing.set(true);
    await this.nextFrame();
  }

  /** Opens the corner editor. Resolves with null if the user cancels. */
  private async adjustCorners(photo: HTMLImageElement, detected: CornerPoints): Promise<CornerPoints | null> {
    this.editingCorners.set(true);
    await this.nextFrame();   // the editor needs a visible container to measure

    return new Promise(resolve => {
      const close = (result: CornerPoints | null) => {
        this.closeCornerEditor();
        resolve(result);
      };

      this.cornerEditor = createCornerEditor({
        container: this.cornerHost.nativeElement,
        image: photo,
        corners: detected,
        toolbar: { labels: { reset: 'بازنشانی', cancel: 'انصراف', apply: 'تاييد' } },
        onConfirm: close,
        onCancel: () => close(null)
      });
    });
  }

  private closeCornerEditor() {
    this.cornerEditor?.destroy();
    this.cornerEditor = undefined;
    this.editingCorners.set(false);
  }

  ngOnDestroy() {
    this.closeCornerEditor();
  }

}
