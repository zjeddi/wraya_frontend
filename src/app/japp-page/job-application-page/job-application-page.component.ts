import { JobApplication } from '../../models/application/job-application.model';
import { Component, Input, OnInit } from '@angular/core';
import { PageControl } from '../../models/common/page-control.model';
import { StarTagComponent } from "../../templates/input-fields/star-tag.component";
import { FormsModule, NgForm } from '@angular/forms';
import { WebService } from '../../services/web.service';
import { UtilService } from '../../services/util.service';
import { DeviceService } from '../../services/device.service';
import { SessionService } from '../../services/session.service';
import { ConstantService } from '../../services/constant.service';
import { NgxImageCompressService } from 'ngx-image-compress';
import { TitleTextComponent } from "../../templates/title-text/title-text.component";
import { AllowInputDirective } from '../../services/directives/allow-input.directive';
import { NgxMaskDirective } from 'ngx-mask';
import { TitleInputComponent } from '../../templates/input-fields/title-input.component';
import { EducationSelectComponent } from '../../templates/input-fields/education-select.component';
import { ReligionSelectComponent } from '../../templates/input-fields/religion-select.component';
import { TextareaInputComponent } from '../../templates/input-fields/textarea-input.component';
import { MobileNumComponent } from '../../templates/input-fields/mobile-num.component';
import { NationalCodeComponent } from '../../templates/input-fields/national-code.component';
import { PhoneInputComponent } from '../../templates/input-fields/phone-input.component';
import { WizardStep } from '../../models/application/wizard-step.model';
import { IconsModule } from '../../templates/icons/icons.module';
import { DateInputComponent } from '../../templates/input-fields/date-input.component';
import { polishPersonalPhoto } from '../../services/personal-photo';

@Component({
    selector: 'job-application-page',
    templateUrl: './job-application-page.component.html',
    styleUrl: './job-application-page.component.css',
    imports: [
      NgxMaskDirective, 
      FormsModule, 
      StarTagComponent, 
      TitleTextComponent, 
      AllowInputDirective,
      TitleInputComponent,
      EducationSelectComponent,
      ReligionSelectComponent,
      TextareaInputComponent,
      MobileNumComponent,
      NationalCodeComponent,
      PhoneInputComponent,
      DateInputComponent,
      IconsModule
    ]
})
export class JobApplicationPageComponent implements OnInit {
  @Input() op!: string;
  control: PageControl = new PageControl();
  screenMode!: string;
  imgResult: string = "";
  imgResultAfterCompression: string = "";
  imgResultBeforeCompression: string = "";
  setting: number = 0;
  japp: JobApplication = new JobApplication();

  currentStep = 0;

  get steps(): WizardStep[] {
      const c = this.control?.config;
      if (!c) return [];
      const steps: WizardStep[] = [];
      if (c.showuserinfo)
          steps.push({ id: 'personal', title: 'مشخصات' });
      if (c.showfamilyinfo)
          steps.push({ id: 'family', title: 'خانواده' });
      if (c.showexperienceinfo)
          steps.push({ id: 'job', title: 'سابقه' });
      if (c.showeduinfo)
          steps.push({ id: 'education', title: 'تحصیلات' });
      if (c.showlanginfo)
          steps.push({ id: 'language', title: 'زبان' });
      if (c.showcomputerinfo)
          steps.push({ id: 'computer', title: 'رایانه' });
      if (c.showotherinfo)
          steps.push({ id: 'extra', title: 'فعالیت‌های جانبی' });
      steps.push({ id: 'confirm', title: 'تأیید' });
      return steps;
  }

  getStepControls(stepId: string): string[] {
    switch (stepId) {
        case 'personal':
            return [
                'uname',
                'family',
                'ncode',
                'issue',
                'bdate',
                'mobile',
                'address'
            ];
        case 'family':
            return [
                'fname',
                'mname'
            ];
        case 'job':
            return [
                'previouswork'
            ];
        case 'education':
            return [];
        case 'language':
            return [];
        case 'computer':
            return [];
        case 'extra':
            return [];
        case 'confirm':
            return [
                'confirmCheck'
            ];
        default:
            return [];
    }
  }

  validateCurrentStep(form: NgForm): boolean {
    const stepId = this.steps[this.currentStep]?.id;
    if (!stepId) {
        return true;
    }
    const controlNames = this.getStepControls(stepId);
    let valid = true;
    for (const name of controlNames) {
        const control = form.controls[name];
        if (!control) {
            continue;
        }
        control.markAsTouched();
        if (control.invalid) {
            valid = false;
        }
    }
    return valid;
  }

  get lastStep(): number {
      return this.steps.length - 1;
  }

  constructor(private imageCompress: NgxImageCompressService,
    private constantService: ConstantService,
    private deviceService: DeviceService, 
    private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService) { }

  compressFile() {
    this.imageCompress.uploadFile().then(async ({ image, orientation }) => {
        this.imgResultBeforeCompression = image;
        //console.log("Size in bytes of the uploaded image was:", this.imageCompress.byteCount(image));
        const limits = this.constantService.images.personely;

        try {
        const upright = await this.imageCompress.compressFile(image, orientation, 100, 100);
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
      let errmsg = "";
      if (((this.setting & 8) === 8) && !this.japp.mobile) {
        errmsg = "لطفا شماره تلفن همراهتان را وارد کنيد تا کد رهگيری به شما پيامک شود.";
      } else {
        if (this.control.config.showexperienceinfo) {
          let interest = this.japp.eduinterest || this.japp.executiveinterest || this.japp.officialinterest || this.japp.cosultinterest || this.japp.publishinterest || this.japp.researchinterest;
          if (!interest) {
            errmsg = "لطفا زمينه ای که تمايل به همکاری داريد را مشخص کنيد.";
          }
        }

        if (this.control.config.showeduinfo) {
          if (!this.japp.diploma && !this.japp.ad && !this.japp.bs && !this.japp.ms && !this.japp.phd) {
            errmsg = "لطفا ميزان تحصيلات خود را وارد نماييد.";
          }
        }
      }

      if (errmsg) {
        await this.utilService.modalAlert(errmsg, "warning", false);
        return;
      } else {
        this.japp.image = this.imgResultAfterCompression;
        if (this.japp.image.length > 23) {
          this.japp.image = this.japp.image.substring(23);
        }

        this.control.enabled = false;
        this.control.submitting = true;
        this.prepareApplication();
        const response = await this.webService.postJobApplication(this.japp, this.setting);
        if (response.entity) {
          const pdata = response.entity;
          this.control.msg = pdata.Message;
          this.control.enabled = true;
          this.control.submitting = false;
          this.control.submitted = true;
          this.control.msgtype = (pdata.Status > 0) ? "text-success" : "text-danger";
        } else {
            await this.utilService.modalError(response.message, "danger", false);
            return;
        }
      }
    } else {
      await this.utilService.alertIncompleteForm();
      return;
    }
  }

  ngOnInit() {
    this.screenMode = this.deviceService.screenMode;
    this.sessionService.setPageVisibleColumns(true, true, false, true, false, true, true, true);
    this.setting = this.sessionService.data.jappdata.setting;
    this.control.config = this.sessionService.data.config.jappitems;
    this.control.op = "submit";
    this.control.enabled = false;
    this.control.msg = "وارد کردن مقادير ستاره دار اجباری است";
    this.control.msgtype = "text-primary";
  }

  prepareApplication() {
    if (!this.japp.askedsalary) {
      this.japp.askedsalary = "0";
    }
    if (!this.japp.dwork) {
      this.japp.dwork = "0";
    }
    if (!this.japp.hwork) {
      this.japp.hwork = "0";
    }
  }

  private activateStep(index: number): void {
      this.currentStep = index;
      window.scrollTo({
          top: 0,
          behavior: 'smooth'
      });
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
          this.activateStep(this.currentStep - 1);
      }
  }

  goToStep(index: number): void {
      if (index <= this.currentStep) {
          this.activateStep(index);
      }
  }

  onFormSubmit(form: NgForm): void {
      if (this.currentStep < this.lastStep) {
          this.nextStep(form);
          return;
      }
      if (!this.validateCurrentStep(form)) {
          return;
      }

      this.submit(form);
  }
}
