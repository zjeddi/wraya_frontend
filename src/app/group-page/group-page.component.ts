import { UtilService } from './../services/util.service';
import { Component, Input, OnInit } from '@angular/core';
import { ToolIconComponent } from "../templates/tool-icon/tool-icon.component";
import { ToolIcon } from '../models/tool-icon.model';
import { ConstantService } from '../services/constant.service';
import { DeviceService } from '../services/device.service';
import { SessionService } from '../services/session.service';
import { NewsMetaItem } from '../models/news/news-meta-item.model';
import { AyehBoxComponent } from "../templates/ayeh-box/ayeh-box.component";
import { HtmBoxComponent } from "../templates/htm-box/htm-box.component";
import { GroupSettingsService } from '../services/group-settings.service';
import { GroupNewItemsComponent } from './group-new-items/group-new-items.component';
import { NewsGridComponent } from "../templates/news-grid/news-grid.component";

@Component({
    selector: 'group-page',
    imports: [
    ToolIconComponent,
    GroupNewItemsComponent,
    AyehBoxComponent,
    HtmBoxComponent,
    NewsGridComponent
],
    templateUrl: './group-page.component.html',
    styleUrl: './group-page.component.css'
})
export class GroupPageComponent implements OnInit {
  @Input() tid: string = "";
  besmArabi: ToolIcon = this.constantService.icons.besmArabi;
  besmFarsi: ToolIcon = this.constantService.icons.besmFarsi;
  salavat: ToolIcon = this.constantService.icons.salavat;
  screenMode: string = "";
  showbesmarabic: boolean = false;
  showbesmfarsi: boolean = false;
  pageorder: Array<string> = [];
  fpnews: Array<NewsMetaItem> = [];
  newItems: Array<any> = [];
  fphtm: string = "";

  constructor(private deviceService: DeviceService,
    private constantService: ConstantService,
    private utilService: UtilService,
    private groupSettingsService: GroupSettingsService,
    public sessionService: SessionService) { }

  async ngOnInit() {
    this.screenMode = this.deviceService.screenMode;
    this.sessionService.setPageVisibleColumns(false, true, false, false, true, false, false, true, true, true, this.tid);

    await this.groupSettingsService.ensureSettings(this.tid, true);
    const gd = this.sessionService.groupData;
    this.pageorder = gd.pageorder;
    this.showbesmarabic = this.pageorder.indexOf('عبارت بسم الله الرحمن الرحيم') >= 0;
    this.showbesmfarsi = this.pageorder.indexOf('عبارت به نام خدا') >= 0;;
    this.newItems = this.utilService.clone(gd.newItems);
    this.fpnews = this.utilService.clone(gd.fpnews);
    this.fphtm = gd.htm;
  }
}
