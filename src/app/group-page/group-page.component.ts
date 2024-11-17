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

@Component({
  selector: 'app-group-page',
  standalone: true,
  imports: [CommonModule, ToolIconComponent, HtmBoxComponent, FrontPageNewsComponent],
  templateUrl: './group-page.component.html',
  styles: ``
})
export class GroupPageComponent implements AfterViewInit {
  @Input() gid: string = "";
  besmArabi: ToolIcon = this.constantService.icons.besmArabi;
  besmFarsi: ToolIcon = this.constantService.icons.besmFarsi;
  salavat: ToolIcon = this.constantService.icons.salavat;
  screenMode: string = "";
  htm: string = "";
  showbesmarabic: boolean = false;
  showbesmfarsi: boolean = false;
  showfirstpage: boolean = false;
  pageorder: any;
  news: any;

  constructor(private deviceService: DeviceService,
    private constantService: ConstantService,
    private utilService: UtilService,
    private sessionService: SessionService,
    private menuService: MenuService,
    private webService: WebService) { }

  async ngAfterViewInit() {
    this.screenMode = this.deviceService.screenMode;
    this.sessionService.setPageVisibleColumns(false, false, false, true, false, false, true, this.gid);

    let response = await this.webService.getGroupData(this.gid);
    if (response.entity) {
      const pdata = response.entity;
      let theme = pdata.theme;
      if (theme < 0) {
        theme = this.sessionService.data.theme;
      }
      this.sessionService.groupData.about = pdata.about;
      this.sessionService.groupData.htm = pdata.htm;
  
      let mtitles = [];
  
      this.sessionService.groupData.menus = this.menuService.getMenus(pdata.menus, true);
  
      let mid = pdata.mid;
      let tid = pdata.tid;
      let ptitle = pdata.ptitle.replace('#', ' ').replace('@', ' ');

      let pageOrder = JSON.parse(pdata.PageStructure);
      let newest = pdata.newest;
      let about = pdata.about;
      let visTitles = "";
      for (let i = 0; i < pdata.groupItems; i++) {
        visTitles = visTitles + pdata.GroupItems[i].itemVis;
        mtitles.push(pdata.GroupItems[i].text());
      }

      let pageorder =pageOrder[0].items;

      this.showbesmarabic = (pageorder.indexOf('عبارت بسم الله الرحمن الرحيم') >= 0);
      this.showbesmfarsi = (pageorder.indexOf('عبارت به نام خدا') >= 0);
      this.showfirstpage = (pageorder.indexOf('متن صفحه نخست') >= 0);
      for (let i = 0; i < pageorder.length; i++) {
          if (pageorder[i] === "جديدترين مطالب") {
            for (let j = 0; j < pdata.newItems; j++) {
              const nitem = pdata.newItems[j];
                let newItem = { index: nitem.index , title: "", items: <any>[] };
                newItem.title = mtitles[nitem.index];
                for (let k = 0; k < nitem.items.length; k++) {
                  let kitem = nitem.items[k];
                    let item = { id: kitem.id, title: kitem.title, date: kitem.date };
                    newItem.items.push(kitem);
                }
                this.sessionService.groupData.newItems.push(newItem);
              };
            }
            else if (pageorder[i] === "اخبار صفحه نخست") {
              for (let j = 0; j < pdata.newsItems; j++) {
                const nsitem = pdata.newsItems[j];
                  let item = new NewsItem();
                  item.id = nsitem.id;
                  item.title = nsitem.title;
                  item.abstract = nsitem.aAbstract;
                  item.password = nsitem.password;
                  item.date = nsitem.date;
                  item.img = this.utilService.getThumbnail(nsitem.img, false);
                  this.sessionService.groupData.fpnews.push(item);
              };
          }
      }
    } else {
        this.utilService.modalAlert(response.message, "danger", false);
    }
  }
}
