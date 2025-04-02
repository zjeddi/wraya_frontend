import { SecurityService } from './../../services/security.service';
import { SessionService } from './../../services/session.service';
import { ConstantService } from '../../services/constant.service';
import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { PoemBoxComponent } from "../poem-box/poem-box.component";
import { HadisBoxComponent } from "../hadis-box/hadis-box.component";
import { QuotationBoxComponent } from "../quotation-box/quotation-box.component";
import { VerboseBoxComponent } from "../verbose-box/verbose-box.component";
import { JokeBoxComponent } from "../joke-box/joke-box.component";
import { LigBartarComponent } from "../lig-bartar/lig-bartar.component";
import { ExternalNewsComponent } from "../external-news/external-news.component";
import { DateBoxComponent } from "../date-box/date-box.component";
import { BirthDatesComponent } from "../birth-dates/birth-dates.component";
import { GroupsBoxComponent } from "../groups-box/groups-box.component";
import { ComponentLinkComponent } from "../component-link/component-link.component";
import { ToolIconComponent } from "../tool-icon/tool-icon.component";
import { ToolIcon } from '../../models/tool-icon.model';
import { AdvBoxComponent } from "../adv-box/adv-box.component";
import { VoteBoxComponent } from "../vote-box/vote-box.component"
import { MashahirBoxComponent } from "../mashahir-box/mashahir-box.component";
import { HtmBoxComponent } from "../htm-box/htm-box.component";
import { SessionData } from '../../models/common/session-data.model';
import { fadeInAnimation, bounceAnimation } from '../../services/animations';

@Component({
    selector: 'app-side-items',
    templateUrl: './side-items.component.html',
    styles: ``,
    animations: [fadeInAnimation, bounceAnimation],
    imports: [CommonModule, VoteBoxComponent, PoemBoxComponent, HadisBoxComponent, QuotationBoxComponent, VerboseBoxComponent, JokeBoxComponent, LigBartarComponent, ExternalNewsComponent, DateBoxComponent, BirthDatesComponent, GroupsBoxComponent, ComponentLinkComponent, ToolIconComponent, AdvBoxComponent, MashahirBoxComponent, HtmBoxComponent]
})

export class SideItemsComponent implements OnInit {
  constructor(private constantService: ConstantService,
    private sessionService: SessionService,
    private securityService: SecurityService
  ) { }

  @Input() items: Array<string> = [];
  @Input() direction: string = "";
  data!: SessionData;
  sitems!: Array<any>;

  yearPoem: ToolIcon = this.constantService.icons.yearPoem;
  farajPray: ToolIcon = this.constantService.icons.farajPray;

  ngOnInit() {
    this.sitems = [];
    this.data = this.sessionService.data;
    //this.arh.push(this.data)

    for (let i = 0; i < this.items.length; i++) {
      const item = this.items[i];
      let sitem = { title: item, type: item, content: "", visible: true};
      if (item === "شعار سال") sitem.title = "سال ١٤٠٤";
      else if (item === "ساعت و تاريخ") sitem.title = this.data.date.today.detailedFormat;
      else if (item === "سخني از مولانا") sitem.title = "دمی با مولانا";
      else if (item === "سخني از حافظ") sitem.title = "بيتی از حافظ";
      else if (item === "لينک صفحه پيش ثبت نام") sitem.title = "پيش ثبت نام";
      else if (item === "لينک صفحه دستاوردها") sitem.title = "دستاوردها";
      else if (item === "لينک صفحه آلبوم") sitem.title = "آلبوم";
      else if (item === "لينک صفحه تماس با ما") sitem.title = "تماس با ما";
      else if (item === "سايت دوستان") sitem.title = "سايتهای مرتبط";
      else if (item === "جدول اختياري يک") {
        sitem.title = this.data.config.arbitrarytables[0];
        sitem.content = this.securityService.decode_b64(this.data.config.arbitrarytables[1]);
        sitem.visible = (sitem.content.length > 10);
      } else if (item === "جدول اختياري دو") {
        sitem.title = this.data.config.arbitrarytables[2];
        sitem.content = this.securityService.decode_b64(this.data.config.arbitrarytables[3]);
        sitem.visible = (sitem.content.length > 10);
      } else if (item === "جدول اختياري سه") {
        sitem.title = this.data.config.arbitrarytables[4];
        sitem.content = this.securityService.decode_b64(this.data.config.arbitrarytables[5]);
        sitem.visible = (sitem.content.length > 10);
      } else if (item === "جدول اختياري چهار") {
        sitem.title = this.data.config.arbitrarytables[6];
        sitem.content = this.securityService.decode_b64(this.data.config.arbitrarytables[7]);
        sitem.visible = (sitem.content.length > 10);
      } else if (item === "جدول اختياري پنج") {
        sitem.title = this.data.config.arbitrarytables[8];
        sitem.content = this.securityService.decode_b64(this.data.config.arbitrarytables[9]);
        sitem.visible = (sitem.content.length > 10);
      }
      this.sitems.push(sitem);
    }
  }
}
