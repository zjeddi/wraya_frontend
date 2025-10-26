import { SessionService } from './../../services/session.service';
import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges } from '@angular/core';
import { ConstantService } from '../../services/constant.service';
import { DeviceService } from '../../services/device.service';
import { ScreenMode } from '../../models/enums/ScreenMode';

@Component({
    selector: 'app-page-header',
    templateUrl: './page-header.component.html',
    styleUrl: './page-header.component.less',
    imports: [CommonModule]
})
export class PageHeaderComponent implements OnChanges {
  @Input() headerText!: string;
  @Input() group!: boolean;
  @Input() theme!: number;
  headerTextLogo!: string;
  ftitle: string = "رايامدرسه";
  screenmode: string = "";

  constructor(private constantService: ConstantService,
    private deviceService: DeviceService,
    private sessionService: SessionService) {}

  ngOnChanges() {
    this.ftitle = this.sessionService.data.config.ftitle + ", رايامدرسه";
    this.screenmode = this.deviceService.screenMode;

    if (this.headerText) {
      if (this.deviceService.screenMode === ScreenMode.EXTRA_SMALL) {
        this.headerText = this.sessionService.data.config.shortTitle;
      }

      let imgSrc = this.constantService.urls.textToLogoUri + "?Lang=F";
      const theme = this.group ? this.sessionService.groupData.theme : this.sessionService.data.config.theme;

      if (this.headerText.indexOf("@") > 0) {
        let headerTxt1 = this.headerText.split('@')[0];
        let headerTxt2 = this.headerText.split('@')[1];
        imgSrc +=  "&textsRelation=10&themeType=" + this.theme + "&Txt1=" + encodeURIComponent(headerTxt1) + "&Txt2=" + encodeURIComponent(headerTxt2);
      }
      else if (this.headerText.indexOf("#") > 0) {
        let headerTxt1 = this.headerText.split('#')[0];
        let headerTxt2 = this.headerText.split('#')[1];
        imgSrc += "&textsRelation=01&themeType=" + this.theme + "&Txt1=" + encodeURIComponent(headerTxt1) + "&Txt2=" + encodeURIComponent(headerTxt2);
      }
      else {
        imgSrc +=  "&textsRelation=10&themeType=" + this.theme + "&Txt1=" + encodeURIComponent(this.headerText) + "&Txt2=";
      }
      this.headerText = this.headerText.replace('#', ' ').replace('@', ' ');
      this.headerTextLogo = imgSrc;
    }
  }
}
