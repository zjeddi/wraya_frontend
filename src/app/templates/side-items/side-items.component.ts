import { SecurityService } from './../../services/security.service';
import { SessionService } from './../../services/session.service';
import { ConstantService } from '../../services/constant.service';
import { Component, Input, OnInit } from '@angular/core';
import { ComponentLinkComponent } from "../component-link/component-link.component";
import { ToolIcon } from '../../models/tool-icon.model';
import { AdvBoxComponent } from "./adv-box/adv-box.component";
import { HtmBoxComponent } from "../htm-box/htm-box.component";
import { SessionData } from '../../models/common/session-data.model';

@Component({
    selector: 'app-side-items',
    templateUrl: './side-items.component.html',
    styleUrl: './side-items.component.css',
    imports: [ 
      ComponentLinkComponent,
      AdvBoxComponent,
      HtmBoxComponent
    ]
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

    for (let i = 0; i < this.items.length; i++) {
      const item = this.items[i];
      let sitem = { title: item, type: item, content: "", visible: true};
      if (item === "لينک صفحه پيش ثبت نام") sitem.title = "پيش ثبت نام";
      else if (item === "لينک صفحه دعوت به همکاری") sitem.title = "دعوت به همکاری";
      else if (item === "لينک صفحه دستاوردها") sitem.title = "دستاوردها";
      else if (item === "لينک صفحه آلبوم") sitem.title = "آلبوم";
      else if (item === "لينک صفحه تماس با ما") sitem.title = "تماس با ما";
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
