import { JobApplication } from './../models/application/job-application.model';
import { SafePersianDirective } from './../directives/safe-persian.directive';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageControl } from '../models/common/page-control.model';
import { ReligionSelectComponent } from "../templates/religion-select/religion-select.component";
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
import { EducationSelectComponent } from "../templates/education-select/education-select.component";

@Component({
    selector: 'app-job-application-page',
    standalone: true,
    templateUrl: './job-application-page.component.html',
    styles: `label { width:110px; margin-right: 10px }`,
    imports: [SafePersianDirective, FormsModule, CommonModule, ReligionSelectComponent, ButtonPanelComponent, StarTagComponent, RestrictInputDirective, EducationSelectComponent]
})
export class JobApplicationPageComponent implements OnInit {
  control: PageControl = new PageControl();
  screenMode!: string;
  imgResult: string = "";
  imgResultAfterCompression: string = "";
  imgResultBeforeCompression: string = "";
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
                console.log("Size in bytes after compression is now:", this.imageCompress.byteCount(compressedImage));
            });
    });
  }

  submit(form: NgForm) {
    if (form.valid) {
      this.japp.image = this.imgResultAfterCompression;
    }
    else {
    }
  }

  ngOnInit() {
    this.screenMode = this.deviceService.screenMode;
    this.utilService.setPageVisibleColumns(false, false, true, false, false);
    this.control.config = JSON.parse(this.sessionService.data.jappdata.items);
    this.control.inputboxwidth= (this.screenMode === "xs") ? "100%" : "250px";
    this.control.op = "submit";
  }
}
