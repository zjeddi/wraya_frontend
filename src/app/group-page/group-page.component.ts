import { MenuService } from './../services/menu.service';
import { WebService } from './../services/web.service';
import { AfterViewInit, Component, Input } from '@angular/core';
import { ToolIconComponent } from "../templates/tool-icon/tool-icon.component";
import { HtmBoxComponent } from "../templates/htm-box/htm-box.component";
import { FrontPageNewsComponent } from "../templates/front-page-news/front-page-news.component";
import { ToolIcon } from '../models/tool-icon.model';
import { ConstantService } from '../services/constant.service';
import { DeviceService } from '../services/device.service';
import { SessionService } from '../services/session.service';
import { UtilService } from '../services/util.service';
import { CommonModule } from '@angular/common';
import { NewsItem } from '../models/news/news-item.model';
import { MapLinks } from '../models/bootstrap/map-links.model';
import { GroupsNewsComponent } from "../templates/groups-news/groups-news.component";

@Component({
    selector: 'app-group-page',
    imports: [CommonModule, ToolIconComponent, HtmBoxComponent, FrontPageNewsComponent, GroupsNewsComponent],
    templateUrl: './group-page.component.html',
    styleUrl: './group-page.component.less'
})
export class GroupPageComponent implements AfterViewInit {
  @Input() tid: string = "";
  besmArabi: ToolIcon = this.constantService.icons.besmArabi;
  besmFarsi: ToolIcon = this.constantService.icons.besmFarsi;
  salavat: ToolIcon = this.constantService.icons.salavat;
  screenMode: string = "";
  showbesmarabic: boolean = false;
  showbesmfarsi: boolean = false;
  pageorder: Array<string> = [];

  constructor(private deviceService: DeviceService,
    private constantService: ConstantService,
    private utilService: UtilService,
    public sessionService: SessionService,
    private menuService: MenuService,
    private webService: WebService) { }

  async ngAfterViewInit() {
    this.screenMode = this.deviceService.screenMode;
    this.sessionService.setPageVisibleColumns(false, false, false, true, false, false, true, this.tid);

    let response = await this.webService.getGroupData(this.tid);
    if (response.entity) {
      const pdata = response.entity;
      let theme = pdata.theme;
      if (theme < 1) {
        theme = this.sessionService.data.theme;
      }
      this.sessionService.groupData.theme = theme;
      this.sessionService.groupData.about = pdata.about;
      this.sessionService.groupData.htm = pdata.htm;
      this.sessionService.groupData.menus = this.menuService.getMenus(pdata.menus, new MapLinks(), true, true);
  
      this.sessionService.groupData.id = pdata.id;
      this.sessionService.groupData.encId = pdata.encId;
      this.sessionService.groupData.ftitle = pdata.title.replace('#', ' ').replace('@', ' ');
      let pageorders = JSON.parse(pdata.pageStructure);

      let porders =pageorders[0].items;

      this.showbesmarabic = (porders.indexOf('عبارت بسم الله الرحمن الرحيم') >= 0);
      this.showbesmfarsi = (porders.indexOf('عبارت به نام خدا') >= 0);
      let newItems = [];
      let fpnews = [];
      this.pageorder = [];
      for (let i = 0; i < porders.length; i++) {
        const porder = porders[i].trim();
        this.pageorder.push(porder);
        if (porder === "جديدترين مطالب") {
          for (let j = 0; j < pdata.newItems.length; j++) {
            const nitem = pdata.newItems[j];
            let newItem = { index: nitem.index, title: nitem.title, items: <any>[] };
            for (let k = 0; k < nitem.items.length; k++) {
              let kitem = nitem.items[k];
              let item = { id: kitem.id, title: kitem.title, date: kitem.date, link: ("content/" + kitem.id + "/" + this.tid) };
              newItem.items.push(item);
            }
            newItems.push(newItem);
          }
          this.sessionService.groupData.newItems = this.utilService.clone(newItems);
        }
        else if (porder === "اخبار صفحه نخست") {
          for (let j = 0; j < pdata.newsItems.length; j++) {
            const nsitem = pdata.newsItems[j];
            let item = new NewsItem();
            item.tid = this.tid;
            item.id = nsitem.id;
            item.title = nsitem.title;
            item.abstract = nsitem.nabstract;
            item.password = nsitem.password;
            item.date = nsitem.date;
            item.img = this.utilService.getThumbnail(nsitem.img, false);
            fpnews.push(item);
          }
          this.sessionService.groupData.fpnews = this.utilService.clone(fpnews);
        }
      }
    } else {
      this.utilService.modalAlert(response.message, "danger", false);
    }
  }
}
