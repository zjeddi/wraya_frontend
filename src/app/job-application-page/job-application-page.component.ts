import { JobApplication } from './../models/application/job-application.model';
import { SafePersianDirective } from './../directives/safe-persian.directive';
import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageControl } from '../models/common/page-control.model';
import { ButtonPanelComponent } from "../templates/button-panel/button-panel.component";
import { RestrictInputDirective } from './../directives/restrict-input.directive';
import { StarTagComponent } from "../templates/star-tag/star-tag.component";
import { FormsModule, NgForm } from '@angular/forms';
import { WebService } from '../services/web.service';
import { UtilService } from '../services/util.service';
import { DeviceService } from '../services/device.service';
import { SessionService } from '../services/session.service';
import { ConstantService } from '../services/constant.service';
import { NgxImageCompressService } from 'ngx-image-compress';
import { TitleTextComponent } from "../templates/title-text/title-text.component";

@Component({
    selector: 'app-job-application-page',
    standalone: true,
    templateUrl: './job-application-page.component.html',
    styleUrl: './job-application-page.component.less',
    imports: [SafePersianDirective, FormsModule, CommonModule, ButtonPanelComponent, StarTagComponent, RestrictInputDirective, TitleTextComponent]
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

  constructor(private imageCompress: NgxImageCompressService,
    private constantService: ConstantService,
    private deviceService: DeviceService, 
    private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService) { }

  compressFile() {
    this.imageCompress.uploadFile().then(({image, orientation}) => {
        this.imgResultBeforeCompression = image;
        console.log("Size in bytes of the uploaded image was:", this.imageCompress.byteCount(image));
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
      if ((this.setting & 8) === 8) {
        this.utilService.modalAlert("لطفا شماره تلفن همراهتان را وارد کنيد تا کد رهگيری به شما پيامک شود.", "warning", false);
      } else {
        if (this.control.config.showexperienceinfo) {
          let interest = this.japp.eduinterest || this.japp.executiveinterest || this.japp.officialinterest || this.japp.cosultinterest || this.japp.publishinterest || this.japp.researchinterest;
          if (!interest) {
            this.utilService.modalAlert("لطفا زمينه ای که تمايل به همکاری داريد را مشخص کنيد.", "warning", false);
            return;
          }
        }

        if (this.control.config.showeduinfo) {
          if (!this.japp.diploma && !this.japp.ad && !this.japp.bs && !this.japp.ms && this.japp.phd) {
            this.utilService.modalAlert("لطفا ميزان تحصيلات خود را وارد نماييد.", "warning", false);
              return;
          }
        }

        this.japp.image = this.imgResultAfterCompression;
        if (this.japp.image.length > 23) {
          this.japp.image = this.japp.image.substring(23);
        }

        this.control.enabled = false;
        this.control.submitting = true;
        let response = await this.webService.postJobApplication(this.japp, this.setting);
        if (response.entity) {
          let pdata = response.entity;
          this.control.msg = pdata.Message;
          this.control.enabled = true;
          this.control.submitting = false;
          this.control.submitted = true;
          this.control.msgtype = (pdata.Status == 1) ? "text-success" : "text-danger";
        } else {
            this.utilService.modalAlert(response.message, "danger", false);
        }
      }
    } else {
      this.utilService.alertIncompleteForm();
    }
  }

  ngOnInit() {
    this.screenMode = this.deviceService.screenMode;
    this.sessionService.setPageVisibleColumns(true, false, false, true, false, false, true);
    this.setting = this.sessionService.data.jappdata.setting;
    this.control.config = JSON.parse(this.sessionService.data.jappdata.items);
    this.control.op = "submit";
    this.control.enabled = false;
    this.control.msg = "وارد کردن مقادير ستاره دار اجباری است";
    this.control.msgtype = "text-primary";
  }
}
