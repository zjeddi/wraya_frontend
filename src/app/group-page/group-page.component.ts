import { SecurityService } from './../services/security.service';
import { MenuService } from './../services/menu.service';
import { WebService } from './../services/web.service';
import { AfterViewInit, Component, Input } from '@angular/core';
import { ToolIconComponent } from "../templates/tool-icon/tool-icon.component";
import { FrontPageNewsComponent } from "../templates/front-page-news/front-page-news.component";
import { ToolIcon } from '../models/tool-icon.model';
import { ConstantService } from '../services/constant.service';
import { DeviceService } from '../services/device.service';
import { SessionService } from '../services/session.service';
import { UtilService } from '../services/util.service';
import { CommonModule } from '@angular/common';
import { NewsItem } from '../models/news/news-item.model';
import { MapLinks } from '../models/bootstrap/maplink/map-links.model';
import { GroupsNewsComponent } from "../templates/groups-news/groups-news.component";
import { AyehBoxComponent } from "../templates/ayeh-box/ayeh-box.component";
import { HtmBoxComponent } from "../templates/htm-box/htm-box.component";

@Component({
    selector: 'app-group-page',
    imports: [CommonModule, ToolIconComponent, FrontPageNewsComponent, GroupsNewsComponent, AyehBoxComponent, HtmBoxComponent],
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
  fpnews: Array<NewsItem> = [];
  newItems: Array<any> = [];
  ayehIcon: ToolIcon = this.constantService.icons.ayehIcon;
  hadisIcon: ToolIcon = this.constantService.icons.hadisIcon;
  jokeIcon: ToolIcon = this.constantService.icons.jokeIcon;
  mashahirIcon: ToolIcon = this.constantService.icons.mashahirIcon;
  quranNewsIcon: ToolIcon = this.constantService.icons.quranNewsIcon;
  itNewsIcon: ToolIcon = this.constantService.icons.itNewsIcon;
  sportNewsIcon: ToolIcon = this.constantService.icons.sportNewsIcon;
  foodNewsIcon: ToolIcon = this.constantService.icons.foodNewsIcon;
  artNewsIcon: ToolIcon = this.constantService.icons.artNewsIcon;
  sanjeshNewsIcon: ToolIcon = this.constantService.icons.sanjeshNewsIcon;
  sresearchNewsIcon: ToolIcon = this.constantService.icons.sresearchNewsIcon;
  kidNewsIcon: ToolIcon = this.constantService.icons.kidNewsIcon;
  healthNewsIcon: ToolIcon = this.constantService.icons.healthNewsIcon;
  fphtm: string = "";

  constructor(private deviceService: DeviceService,
    private constantService: ConstantService,
    private securityService: SecurityService,
    private utilService: UtilService,
    public sessionService: SessionService,
    private menuService: MenuService,
    private webService: WebService) { }

  async ngAfterViewInit() {
    this.screenMode = this.deviceService.screenMode;
    this.sessionService.setPageVisibleColumns(false, true, false, false, true, false, false, true, true, true, this.tid);

    
    const response = await this.webService.getGroupData(this.tid);
    if (response.entity) {
      const pdata = response.entity;
      let theme = pdata.theme;
      if (theme < 1) {
        theme = this.sessionService.data.config.theme;
      }
      this.sessionService.groupData.theme = theme;
      this.sessionService.groupData.about = pdata.about ? this.securityService.decode_b64(pdata.about) : "";
      this.sessionService.groupData.htm = pdata.htm ? this.securityService.decode_b64(pdata.htm) : "";
      this.sessionService.groupData.menus = this.menuService.getMenus(pdata.menus, new MapLinks(), true, true);
  
      this.sessionService.groupData.id = pdata.id;
      this.sessionService.groupData.encId = pdata.encId;
      this.sessionService.groupData.ftitle = pdata.title.replace('#', ' ').replace('@', ' ');
      let pageorders = pdata.pageStructure;

      let porders =pageorders[0].items;

      this.showbesmarabic = (porders.indexOf('عبارت بسم الله الرحمن الرحيم') >= 0);
      this.showbesmfarsi = (porders.indexOf('عبارت به نام خدا') >= 0);
      this.newItems = [];
      this.fpnews = [];
      this.pageorder = [];
      for (let i = 0; i < porders.length; i++) {
        const porder = porders[i].trim();
        this.pageorder.push(porder);
        if (porder === "متن صفحه نخست") {
          this.fphtm = this.sessionService.groupData.htm;
        }
        else if (porder === "جديدترين مطالب") {
          for (let j = 0; j < pdata.newItems.length; j++) {
            const nitem = pdata.newItems[j];
            let newItem = { index: nitem.index, title: nitem.title, items: <any>[] };
            for (let k = 0; k < nitem.items.length; k++) {
              let kitem = nitem.items[k];
              let item = { id: kitem.id, title: kitem.title, date: kitem.date, link: ("/group/content/" + this.tid + "/" + kitem.id) };
              newItem.items.push(item);
            }
            this.newItems.push(newItem);
          }
          this.sessionService.groupData.newItems = this.utilService.clone(this.newItems);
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
            this.fpnews.push(item);
          }
          this.sessionService.groupData.fpnews = this.utilService.clone(this.fpnews);
        }
      }
    } else {
      await this.utilService.modalError(response.message, "danger", false);
    }
  }
}
