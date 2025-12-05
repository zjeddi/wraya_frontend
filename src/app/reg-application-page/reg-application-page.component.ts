import { WebService } from './../services/web.service';
import { RegisterApplication } from './../models/application/register-application.model';
import { UtilService } from './../services/util.service';
import { DeviceService } from './../services/device.service';
import { SessionService } from './../services/session.service';
import { Router } from '@angular/router';
import { ConstantService } from './../services/constant.service';
import { AfterViewInit, Component, HostListener, Input, OnInit } from '@angular/core';
import { PageControl } from '../models/common/page-control.model';
import { CommonModule } from '@angular/common';
import { StarTagComponent } from "../templates/star-tag/star-tag.component";
import { ButtonPanelComponent } from "../templates/button-panel/button-panel.component";
import { TitleTextComponent } from "../templates/title-text/title-text.component";
import { NgxImageCompressService } from 'ngx-image-compress';
import { LivingWithOptionsComponent } from "../templates/living-with-options/living-with-options.component";
import { AshnayeeOptionsComponent } from "../templates/ashnayee-options/ashnayee-options.component";
import { FormsModule, NgForm } from '@angular/forms';
import { IconsModule } from '../templates/icons/icons.module';
import { AllowInputDirective } from '../services/directives/allow-input.directive';
import { SafePersianDirective } from '../services/directives/safe-persian.directive';
import { NgxMaskDirective } from 'ngx-mask';
import { PaymentEvents } from '../models/enums/payment-events';
import { TempDataTypes } from '../models/enums/temp-data-types';
import { CacheService } from '../services/cache.service';
import SignaturePad from "signature_pad";

@Component({
    selector: 'app-reg-application-page',
    templateUrl: './reg-application-page.component.html',
    styleUrl: './reg-application-page.component.less',
    providers: [NgxImageCompressService],
    imports: [NgxMaskDirective, FormsModule, IconsModule, CommonModule, StarTagComponent, ButtonPanelComponent, TitleTextComponent, LivingWithOptionsComponent, AshnayeeOptionsComponent, AllowInputDirective, SafePersianDirective],
  })
export class RegApplicationPageComponent implements OnInit, AfterViewInit {

  @HostListener("window:storage", ["$event"])
  async onStorageChange(event: StorageEvent) {
    console.log("Finance LocalStorage Change");
    if (event.key === PaymentEvents.REGISTER_PAYMENT) {
      console.log("Finance REG detection");
      const amount = event.newValue;
      console.log("Finance REG payment : " + amount);
      console.log("Finance LocalStorage value : ");
      console.log(localStorage);
      console.log("Finance LocalStorage value after deletion : ");
      this.cacheService.deletePaymentAmountData(PaymentEvents.REGISTER_PAYMENT);
      if (amount) {
        let paymentBox = document.getElementById("paymentBox") as HTMLInputElement;
        paymentBox.value = amount;
        this.sessionService.data.deleteTempData(TempDataTypes.TRANSACTIONS);
        console.log("Finance invalidating transactions cache");
        await this.submitData();
      }
    }
  }

  @Input() op!: string;
  control: PageControl = new PageControl();
  screenMode: string = "";
  setting: number = 0;
  originalcourses: Array<string> = [];
  courses: Array<string> = [];
  originalsemesters: Array<any> = [];
  semesters: Array<any> = [];
  reg: RegisterApplication = new RegisterApplication();
  imgResultAfterCompression: string = "";
  imgResultBeforeCompression: string = '';
  sig!: SignaturePad;
  file!: File;
  cost: number = 0;

  constructor(private router: Router,
    private imageCompress: NgxImageCompressService,
    private cacheService: CacheService,
    private constantService: ConstantService,
    private deviceService: DeviceService,
    private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService
  ) {}

  compressFile() {
    this.imageCompress.uploadFile().then(({image, orientation}) => {
      this.imgResultBeforeCompression = image;
      const iqlty = this.constantService.images.personely.quality;
      const maxw = this.constantService.images.personely.maxwidth;
      const maxh = this.constantService.images.personely.maxheight;
      this.imageCompress
          .compressFile(image, orientation, iqlty, iqlty, maxw, maxh)
          .then(compressedImage => {
              this.imgResultAfterCompression = compressedImage;
          });
    });
  }

  async submit(form: NgForm) {
    if (form.valid) {
      await this.submitData();
    } else {
      await this.utilService.alertIncompleteForm();
    }
  }

  async submitData() {
    const ncode = this.reg.ncode;
    if ((((this.setting & 16) === 16) || ((this.setting & 32) === 32)) && !this.reg.fmobile && !this.reg.mmobile) {
      await this.utilService.modalAlert("لطفا شماره همراه پدر يا مادر را وارد کنيد تا کد رهگيری به شما پيامک شود.", "danger", false);
      return;
    } else if ((this.control.config.showpic === '2') && (this.imgResultAfterCompression.length < 100)) {
      await this.utilService.modalAlert("تصوير پرسنلی را وارد نماييد", "danger", false);
      return;
    } else {
      let progress = true;
      if (this.sig) {
        this.reg.signature = this.sig.toDataURL();
        if (this.reg.signature.length > 8000) {
          progress = false;
          await this.utilService.modalAlert("لطفا امضای کوچکتری انتخاب کنيد", "danger", false);
          return;
        }
      }

      if (progress) {
        this.reg.image = this.imgResultAfterCompression;
        if (this.reg.image.length > 23) {
          this.reg.image = this.reg.image.substring(23);
        }

        if ((this.cost > 0) && (this.reg.payment === 0)) {
          if (ncode) {
            await this.utilService.paymentLink(this.sessionService.data.config.finance.terminalInfos, "register", this.cost, ncode);
          } else {
            await this.utilService.modalAlert(this.constantService.messages.ncodeReuired, "danger", false);
          }
          return;
        }

        this.control.enabled = false;
        this.control.submitting = true;
        const response = await this.webService.postRegisterApplication(this.reg, this.file, this.setting, this.op);
        if (response.entity) {
          const pdata = response.entity;
          this.control.enabled = true;
          this.control.submitting = false;
          this.control.submitted = true;
          if (pdata.success == 1) {
            this.control.msg = "کد رهگيری : " + pdata.regId + "<br/>" + pdata.msg;
            this.control.msgtype = "text-success";
          } else {
            this.control.msg = pdata.msg;
            this.control.msgtype = "text-danger";
          }
        } else {
            await this.utilService.modalError(response.message, "danger", false);
        }
      }
    }
  }

  ngOnInit() {
    this.screenMode = this.deviceService.screenMode;
    this.setting = this.sessionService.data.sregdata.setting;
    if (!this.sessionService.data.sregdata.link) {
      this.router.navigate(['/firstpage']);
    }
    this.cost = this.sessionService.data.sregdata.cost;

    this.control.config = this.sessionService.data.config.regitems;
    this.control.op = "submit";
    this.control.enabled = false;
    this.control.msg = "وارد کردن مقادير ستاره دار اجباری است";
    this.control.msgtype = "text-primary";
    this.originalcourses = this.sessionService.data.config.courses.slice();
    this.courses = this.sessionService.data.config.courses.slice();
    this.originalsemesters = this.sessionService.data.config.semesters;
    this.semesters = this.sessionService.data.config.semesters;

    if (this.control.config.excludedcourses) {
      let courses = [];
      let excourses = this.control.config.excludedcourses.split(",");
      for (let i = 0; i < this.courses.length; i++) {
          let crse = this.courses[i];
          if (!excourses.includes(crse)) {
              courses.push(crse);
          }
      }
      this.courses = courses;
      this.reg.course = courses[0];
    };

    if (this.control.config.includedsemesters) {
      let semesters = [];
      let insemesters = this.control.config.includedsemesters.split(",");
      for (let i = 0; i < insemesters.length; i++) {
          let insmstr = { code: insemesters[i], title: "پايه " + this.utilService.numToCount(insemesters[i]) };
          semesters.push(insmstr);
      }
      for (let j = 0; j < this.semesters.length; j++) {
          semesters.push(this.semesters[j]);
      }
      this.semesters = semesters;
      this.reg.semester = semesters[0].code;
    }

    if (this.control.config.excludedsemesters) {
      let semesters = [];
      let exsemesters = this.control.config.excludedsemesters.split(",");
      for (let i = 0; i < this.semesters.length; i++) {
          let smstr = this.semesters[i];
          if (!exsemesters.includes(smstr.code)) {
              semesters.push(smstr);
          }
      }
      this.semesters = semesters;
      this.reg.semester = semesters[0].code;
    }

    if (this.control.config.showsemester <= 0) {
      this.reg.semester = this.semesters[0].code;
    }
  }

  clear() {
    this.sig.clear();
  }

  ngAfterViewInit() {
    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true);
    this.sig = new SignaturePad(<HTMLCanvasElement>document.getElementById("canvas"));
  }

  onChange(event: any) {
    const file: File = event.target.files[0];

    if (file) {
      this.file = file;
    }
  }    
}
