import { SessionService } from './../../services/session.service';
import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, Input } from '@angular/core';
import { ConstantService } from '../../services/constant.service';

@Component({
    selector: 'app-page-header',
    templateUrl: './page-header.component.html',
    styleUrl: './page-header.component.less',
    imports: [CommonModule]
})
export class PageHeaderComponent implements AfterViewInit {
  @Input() headerText!: string;
  @Input() group!: boolean;
  headerTextLogo!: string;
  ftitle: string = "رايامدرسه";

  constructor(private constantService: ConstantService,
    private sessionService: SessionService) {}

  ngAfterViewInit() {
    this.ftitle = this.sessionService.data.config.ftitle + ", رايامدرسه";

    if (this.headerText) {
      let imgSrc = this.constantService.urls.textToLogoUri + "?Lang=F";
      const theme = this.group ? this.sessionService.groupData.theme : this.sessionService.data.config.theme;

      if (this.headerText.indexOf("@") > 0) {
          let txt1 = this.headerText.split('@')[0];
          let txt2 = this.headerText.split('@')[1];
          imgSrc +=  "&textsRelation=10&themeType=" + theme + "&Txt1=" + encodeURIComponent(txt1) + "&Txt2=" + encodeURIComponent(txt2);
      }
      else if (this.headerText.indexOf("#") > 0) {
          var txt1 = this.headerText.split('#')[0];
          var txt2 = this.headerText.split('#')[1];
          imgSrc += "&textsRelation=01&themeType=" + theme + "&Txt1=" + encodeURIComponent(txt1) + "&Txt2=" + encodeURIComponent(txt2);
      }
      else {
        imgSrc +=  "&textsRelation=10&themeType=" + theme + "&Txt1=" + encodeURIComponent(this.headerText) + "&Txt2=";
      }
      this.headerTextLogo = imgSrc;
    }
  }
}
