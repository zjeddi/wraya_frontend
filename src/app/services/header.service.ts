import { SessionService } from './session.service';
import { ConstantService } from './constant.service';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HeaderService {

  constructor(private constantService: ConstantService, private sessionService: SessionService) { }

  getHeaderLogo(ptitle: string, group: boolean) {
    let imgSrc = this.constantService.urls.textToLogoUri + "?Lang=F";
    const theme = group ? this.sessionService.groupData.theme : this.sessionService.data.theme;

    if (ptitle.indexOf("@") > 0) {
        let txt1 = ptitle.split('@')[0];
        let txt2 = ptitle.split('@')[1];
        imgSrc +=  "&textsRelation=10&themeType=" + theme + "&Txt1=" + encodeURIComponent(txt1) + "&Txt2=" + encodeURIComponent(txt2);
    }
    else if (ptitle.indexOf("#") > 0) {
        var txt1 = ptitle.split('#')[0];
        var txt2 = ptitle.split('#')[1];
        imgSrc += "&textsRelation=01&themeType=" + theme + "&Txt1=" + encodeURIComponent(txt1) + "&Txt2=" + encodeURIComponent(txt2);
    }
    else {
      imgSrc +=  "&textsRelation=10&themeType=" + theme + "&Txt1=" + encodeURIComponent(ptitle) + "&Txt2=";
    }
    return "<img class='HeaderTxtImg' src='" + imgSrc + "'/>";
  }
}
