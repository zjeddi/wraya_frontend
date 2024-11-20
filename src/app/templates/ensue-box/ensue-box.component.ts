import { WebService } from './../../services/web.service';
import { ConstantService } from './../../services/constant.service';
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AllowInputDirective } from '../../directives/allow-input.directive';

@Component({
  selector: 'app-ensue-box',
  standalone: true,
  imports: [CommonModule, FormsModule, AllowInputDirective],
  templateUrl: './ensue-box.component.html',
  styleUrl: './ensue-box.component.less'
})
export class EnsueBoxComponent {
  activeModal = inject(NgbActiveModal);
  @Input() showPrint: boolean = false;
  @Input() type: string = "";
  @Input() schoolAddress: string = "";
  @Input() schoolName: string = "";
  message: string = "برای ادامه کد رهگيری را وارد نماييد";
  msgType: string = "info";
  messages: Array<any> = [];
  entered: boolean = false;
  errortries: number = 0;
  image: string = "";
  name: string = "";
  date: string = "";
  family: string = "";
  reg: string = "";
  course: string = "";
  semester: string = "";
  code: string = "";
  chairNum: number = 0;

  constructor(private ConstantService: ConstantService,
    private webService: WebService
  ) {}

  printCart() {
    let newPage = "<html><head><link type=\'text/css\' rel=\'stylesheet\' href=\'" + this.ConstantService.urls.resourceUri + "/cardThemes/Theme11/FStyle.css\'/>";
    newPage += "<meta http-equiv=\'Content-Type\' content=\'text/html; charset=utf-8\' />";
    newPage += "</head><body onload='window.print();'>";
    newPage += "<div><printer-warning></printer-warning>";
    newPage += "<div class='table0'>";
    newPage += "<div class='Card'>";
    newPage += "<div class='cardHeader'>پيش ثبت نام<br/>" + this.schoolName + "</div>";
    newPage += "<div class='personelyPicWrapper'><img class='personelyPic' src='" + this.image + "' /></div>";
    newPage += "<div class='cardInfo'>";
    newPage += "<div class='Title'>" + this.name + " " + this.family + "</div>";
    newPage += "<div>ثبت نام در " + this.course + " (" + this.semester + ")</div>";
    newPage += "<div>کد رهگيری <span class='code'>" +this.code + "</span></div>";
    if (this.chairNum > 0) {
      newPage += "<div class='chair'>شماره صندلی " + this.chairNum + "</div>";
    }
    newPage += "</div>";
    newPage += "<div class='cardFooter'>" + this.schoolAddress + "</div>";
    newPage += "</div>";
    newPage += "</div>";
    newPage += "</div></body></html>";
    let j = window.open('');
    j?.document.write(newPage);
    j?.document.close();
  }

  async submitEnsue(form: NgForm) {
    if (form.valid) {
      this.code = "";
      let response = await this.webService.getEnsue(this.code, this.type);
      if (response.entity) {
        var pdata = response.entity;
        this.entered = (pdata.result == 1);
        if (this.entered) {
            this.image = pdata.image;
            if (!this.image) {
                this.image = this.ConstantService.images.emptyImage;
            }
            else {
              this.image = "data:image/jpeg; base64," + this.image;
            }
            this.date = pdata.date;
            this.name = pdata.name;
            this.family = pdata.family;
            if (this.type == "0") {
              this.course = pdata.course;
              this.semester = pdata.semester;
              this.chairNum = pdata.chairNum;
            }
            this.messages = pdata.messages;
        }
        else {
          this.message = "کد رهگيری وارد شده معتبر نمی باشد";
          this.msgType = "danger";
          this.errortries++;
        }
      } else {
        this.message = response.message;
        this.msgType = "danger";
      }
    }
  }
}
