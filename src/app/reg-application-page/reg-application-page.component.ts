import { ConstantService } from './../services/constant.service';
import { Component } from '@angular/core';
import { PageControl } from '../models/common/page-control.model';
import { CommonModule } from '@angular/common';
import { StarTagComponent } from "../templates/star-tag/star-tag.component";
import { ButtonPanelComponent } from "../templates/button-panel/button-panel.component";
import { TitleTextComponent } from "../templates/title-text/title-text.component";
import { NationalitySelectComponent } from "../templates/nationality-select/nationality-select.component";
import { GenderSelectComponent } from "../templates/gender-select/gender-select.component";
import { ReligionSelectComponent } from "../templates/religion-select/religion-select.component";
import { RestrictInputDirective } from './../directives/restrict-input.directive';
import { NgxImageCompressService } from 'ngx-image-compress';
import { MobileNumberComponent } from "../templates/mobile-number/mobile-number.component";
import { NationalCodeComponent } from "../templates/national-code/national-code.component";
import { EducationSelectComponent } from "../templates/education-select/education-select.component";
import { EmailFieldComponent } from "../templates/email-field/email-field.component";
import { PersianDateComponent } from "../templates/persian-date/persian-date.component";
import { ForeignNationalCodeComponent } from "../templates/foreign-national-code/foreign-national-code.component";
import { ReactiveFormsModule } from '@angular/forms';
import { LivingWithOptionsComponent } from "../templates/living-with-options/living-with-options.component";
import { AshnayeeOptionsComponent } from "../templates/ashnayee-options/ashnayee-options.component";

@Component({
    selector: 'app-reg-application-page',
    standalone: true,
    templateUrl: './reg-application-page.component.html',
    styles: ``,
    providers: [NgxImageCompressService ],
    imports: [CommonModule, ReactiveFormsModule, StarTagComponent, ButtonPanelComponent, TitleTextComponent, NationalitySelectComponent, GenderSelectComponent, ReligionSelectComponent, MobileNumberComponent, NationalCodeComponent, EducationSelectComponent, EmailFieldComponent, PersianDateComponent, ForeignNationalCodeComponent, LivingWithOptionsComponent, AshnayeeOptionsComponent]
})
export class RegApplicationPageComponent {
  control: PageControl = new PageControl();
  reg: any;
  imgResult: string = "";
  imgResultAfterCompression: string = "";
  imgResultBeforeCompression: string = '';

  constructor(private imageCompress: NgxImageCompressService,
    private constantService: ConstantService
  ) {}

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

  print() {
    throw new Error('Method not implemented.');
  }

  submit() {
    throw new Error('Method not implemented.');
  }
}
