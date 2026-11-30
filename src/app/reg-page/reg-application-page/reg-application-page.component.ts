import { TextareaInputComponent } from './../../templates/input-fields/textarea-input.component';
import { WebService } from './../../services/web.service';
import { RegisterApplication } from './../../models/application/register-application.model';
import { UtilService } from './../../services/util.service';
import { DeviceService } from './../../services/device.service';
import { SessionService } from './../../services/session.service';
import { Router } from '@angular/router';
import { ConstantService } from './../../services/constant.service';
import { AfterViewInit, Component, HostListener, Input, OnInit } from '@angular/core';
import { PageControl } from '../../models/common/page-control.model';
import { StarTagComponent } from "../../templates/input-fields/star-tag.component";
import { TitleTextComponent } from "../../templates/title-text/title-text.component";
import { NgxImageCompressService } from 'ngx-image-compress';
import { FormsModule, NgForm } from '@angular/forms';
import { IconsModule } from '../../templates/icons/icons.module';
import { AllowInputDirective } from '../../services/directives/allow-input.directive';
import { SafePersianDirective } from '../../services/directives/safe-persian.directive';
import { PaymentEvents } from '../../models/enums/payment-events';
import { TempDataTypes } from '../../models/enums/temp-data-types';
import { CacheService } from '../../services/cache.service';
import { LivingWithOptionsComponent } from './living-with-options/living-with-options.component';
import { AshnayeeOptionsComponent } from './ashnayee-options/ashnayee-options.component';
import { WizardStep } from '../../models/application/wizard-step.model';
import { TitleInputComponent } from '../../templates/input-fields/title-input.component';
import { DateInputComponent } from '../../templates/input-fields/date-input.component';
import { MobileNumComponent } from '../../templates/input-fields/mobile-num.component';
import { NationalCodeComponent } from '../../templates/input-fields/national-code.component';
import { ReligionSelectComponent } from '../../templates/input-fields/religion-select.component';
import { EducationSelectComponent } from '../../templates/input-fields/education-select.component';
import { PhoneInputComponent } from '../../templates/input-fields/phone-input.component';
import { polishPersonalPhoto } from '../../services/personal-photo';
import SignaturePad from "signature_pad";

@Component({
    selector: 'reg-application-page',
    templateUrl: './reg-application-page.component.html',
    styleUrl: './reg-application-page.component.css',
    providers: [NgxImageCompressService],
    imports: [
        FormsModule, 
        IconsModule, 
        StarTagComponent, 
        TitleTextComponent, 
        LivingWithOptionsComponent, 
        AshnayeeOptionsComponent, 
        AllowInputDirective,
        SafePersianDirective,
        TitleInputComponent,
        DateInputComponent,
        MobileNumComponent,
        NationalCodeComponent,
        ReligionSelectComponent,
        EducationSelectComponent,
        PhoneInputComponent,
        TextareaInputComponent
    ],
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
  readonly allSteps: WizardStep[] = [
      { id: 'student', title: 'مشخصات' },
      { id: 'school', title: 'نمرات' },
      { id: 'parents', title: 'والدین' },
      { id: 'family', title: 'خانواده' },
      { id: 'other', title: 'موارد دیگر' },
      { id: 'confirm', title: 'تأیید' }
  ];
  currentStep = 0;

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
    this.imageCompress.uploadFile().then(async ({ image, orientation }) => {
        this.imgResultBeforeCompression = image;
        const limits = this.constantService.images.personely;

        try {
        // fix EXIF orientation only, at full size and quality
        const upright = await this.imageCompress.compressFile(image, orientation, 100, 100);

        // crop, straighten, auto-rotate, enhance and fit within the limits
        this.imgResultAfterCompression = await polishPersonalPhoto(
            upright,
            limits.maxwidth,
            limits.maxheight
        );
        } catch (error) {
        console.error('Could not process the photo', error);
        }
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
      this.router.navigate(['firstpage']);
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

  clearSignature() {
    this.sig?.clear();
  }

  ngAfterViewInit() {
    this.sessionService.setPageVisibleColumns(true, true, false, true, false, true, true, true);
  }

  onChange(event: any) {
    const file: File = event.target.files[0];

    if (file) {
      this.file = file;
    }
  }

  get steps(): WizardStep[] {
      const c = this.control?.config;
      if (!c) {
          return [];
      }
      const steps: WizardStep[] = [];

      if (c.showuserinfo) {
          steps.push({
              id: 'student',
              title: 'مشخصات'
          });
      }

      if (
          c.showschoolinfo ||
          c.showgradeinfo ||
          c.showolympiad > 0 ||
          c.showmedals > 0
      ) {
          steps.push({
              id: 'school',
              title: 'نمرات'
          });
      }

      if (c.showfinfo || c.showminfo) {
          steps.push({
              id: 'parents',
              title: 'والدین'
          });
      }

      if (c.showhomeinfo) {
          steps.push({
              id: 'family',
              title: 'خانواده'
          });
      }

      if (c.showotherinfo) {
          steps.push({
              id: 'other',
              title: 'موارد دیگر'
          });
      }

      // Always available
      steps.push({
          id: 'confirm',
          title: 'تأیید'
      });

      return steps;
  }

  get lastStep(): number {
      return this.steps.length - 1;
  }

  nextStep(form: NgForm): void {
    if (!this.validateCurrentStep(form)) {
        return;
    }

    if (this.currentStep < this.lastStep) {
        this.activateStep(this.currentStep + 1);
    }
  }

  previousStep(): void {

      if (this.currentStep > 0) {
          this.currentStep--;

          window.scrollTo({
              top: 0,
              behavior: 'smooth'
          });
      }
  }

  goToStep(index: number): void {
    if (index <= this.currentStep) {
        this.activateStep(index);
    }
  }

  private initSignaturePad(): void {
        setTimeout(() => {
            const canvas = document.getElementById('canvas') as HTMLCanvasElement;

            if (canvas && !this.sig) {
                this.sig = new SignaturePad(canvas);
            }
        });
  }

  private activateStep(index: number): void {
    this.currentStep = index;

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

    if (this.steps[index]?.id === 'other') {
        this.initSignaturePad();
    }
  }

  private validateCurrentStep(form: NgForm): boolean {

      const step = this.steps[this.currentStep];

      if (!step) {
          return true;
      }

      const controls = this.getStepControls(step.id);

      let valid = true;

      for (const name of controls) {

          const control = form.controls[name];

          if (control?.invalid) {
              control.markAsTouched();
              valid = false;
          }
      }

      return valid;
  }

  private getStudentControls(): string[] {
    const fields: string[] = [
        'name',
        'family',
        'ncode'
    ];
    if (this.control.config.showscode > 0) {
        fields.push('scode');
    }
    if (this.control.config.showsissue > 0) {
        fields.push('sissue');
    }
    if (this.control.config.showsserial > 0) {
        fields.push('sserial');
    }
    if (this.control.config.showbdate > 0) {
        fields.push('bdate');
    }
    if (this.control.config.showgender > 0) {
        fields.push('gender');
    }
    if (
        this.control.config.showsemester > 0 &&
        (
            this.originalcourses.length > 1 ||
            this.originalsemesters.length > 1
        )
    ) {

        if (this.originalcourses.length > 1) {
            fields.push('course');
        }

        if (this.originalsemesters.length > 1) {
            fields.push('semester');
        }
    }
    if (this.control.config.showintroducer > 0) {
        fields.push('ashnaayee');
    }
    if (this.control.config.showmobile > 0) {
        fields.push('mobile');
    }
    if (this.control.config.showinterviewdate > 0) {
        fields.push('interviewdate');
    }
    return fields;
  }

  private getSchoolControls(): string[] {
      const fields: string[] = [];
      if (this.control.config.showschooltype > 0) {
          fields.push('schoolType');
      }
      if (this.control.config.showschoolname > 0) {
          fields.push('schoolname');
      }
      if (this.control.config.showschooladdress > 0) {
          fields.push('schooladdress');
      }
      if (this.control.config.showgradeinfo) {
          for (
              let i = 0;
              i < this.control.config.lessons.length;
              i++
          ) {

              if (this.control.config.lessons[i].show > 0) {
                  fields.push('grade' + i);
              }
          }
      }
      if (this.control.config.showolympiad > 0) {
          fields.push('olympiad');
      }
      if (this.control.config.showmedals > 0) {
          fields.push('medals');
      }
      return fields;
  }
  
  private getParentControls(): string[] {
      const fields: string[] = [];
      if (this.control.config.showfinfo) {
          if (this.control.config.showfname > 0) {
              fields.push('fname');
          }
          if (this.control.config.showfbdate > 0) {
              fields.push('fbdate');
          }
          if (this.control.config.showfncode > 0) {
              fields.push('fncode');
          }
          if (this.control.config.showfmajor > 0) {
              fields.push('fmajor');
          }
          if (this.control.config.showfjob > 0) {
              fields.push('fjob');
          }
          if (this.control.config.showfphone > 0) {
              fields.push('fphone');
          }
          if (this.control.config.showfmobile > 0) {
              fields.push('fmobile');
          }
          if (this.control.config.showfemail > 0) {
              fields.push('femail');
          }
      }

      if (this.control.config.showminfo) {
          if (this.control.config.showmname > 0) {
              fields.push('mname');
          }
          if (this.control.config.showmbdate > 0) {
              fields.push('mbdate');
          }
          if (this.control.config.showmncode > 0) {
              fields.push('mncode');
          }
          if (this.control.config.showmmajor > 0) {
              fields.push('mmajor');
          }
          if (this.control.config.showmjob > 0) {
              fields.push('mjob');
          }
          if (this.control.config.showmphone > 0) {
              fields.push('mphone');
          }
          if (this.control.config.showmmobile > 0) {
              fields.push('mmobile');
          }
          if (this.control.config.showmemail > 0) {
              fields.push('memail');
          }
      }
      return fields;
  }

  private getFamilyControls(): string[] {
      const fields: string[] = [];
      if (this.control.config.showuniversityhistory > 0) {
          fields.push('familyuniversity');
      }
      if (this.control.config.showfamilyhome > 0) {
          fields.push('homestatus');
      }
      if (
          this.reg.homestatus === 'اجاره' &&
          this.control.config.showrentalcode > 0
      )
      {
          fields.push('rentalcode');
      }
      if (this.control.config.showfamilystatus > 0) {
          fields.push('familystatus');
      }
      if (this.control.config.showlivingwith > 0) {
          fields.push('livingwith');
      }
      if (this.control.config.showaddress > 0) {
          fields.push('address');
      }
      if (this.control.config.showzip > 0) {
          fields.push('zip');
      }
      if (this.control.config.showphone > 0) {
          fields.push('phone');
      }
      return fields;
  }

  private getOtherControls(): string[] {
      const fields: string[] = [];
      if (this.control.config.showphysicalcondition > 0) {
          fields.push('physicalcondition');
      }
      if (this.control.config.showillness > 0) {
          fields.push('illness');
      }
      if (this.control.config.showdisorder > 0) {
          fields.push('disorder');
      }
      if (this.control.config.showmedicine > 0) {
          fields.push('medicine');
      }
      if (this.control.config.showcomment > 0) {
          fields.push('comment');
      }
      return fields;
  }

  private getStepControls(stepId: string): string[] {
      switch (stepId) {
          case 'student':
              return this.getStudentControls();
          case 'school':
              return this.getSchoolControls();
          case 'parents':
              return this.getParentControls();
          case 'family':
              return this.getFamilyControls();
          case 'other':
              return this.getOtherControls();
          case 'confirm':
              return ['confirmCheck'];
          default:
              return [];
      }
  }
}
