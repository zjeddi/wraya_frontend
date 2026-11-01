import { Injectable } from "@angular/core";
import { NewsItem } from "../models/news/news-item.model";
import { MenuService } from "./menu.service";
import { SecurityService } from "./security.service";
import { SessionService } from "./session.service";
import { UtilService } from "./util.service";
import { WebService } from "./web.service";
import { MapLinks } from "../models/bootstrap/maplink/map-links.model";

@Injectable({ providedIn: 'root' })
export class GroupSettingsService {
  private currentTid?: string;

  constructor(
    private webService: WebService,
    private sessionService: SessionService,
    private securityService: SecurityService,
    private menuService: MenuService,
    private utilService: UtilService
  ) {}

  async ensureSettings(tid: string, force = false): Promise<void> {
    if (!force && this.currentTid === tid) return;

    const response = await this.webService.getGroupData(tid);
    if (!response.entity) {
      await this.utilService.modalError(response.message, "danger", false);
      return;
    }

    const pdata = response.entity;
    const gd = this.sessionService.groupData;

    let theme = pdata.theme;
    if (theme < 1) {
      theme = this.sessionService.data.config.theme;
    }
    gd.theme = theme;
    gd.about = pdata.about ? this.securityService.decode_b64(pdata.about) : "";
    gd.htm = pdata.htm ? this.securityService.decode_b64(pdata.htm) : "";
    gd.menus = this.menuService.getMenus(pdata.menus, new MapLinks(), true, true);
    gd.id = pdata.id;
    gd.encId = pdata.encId;
    gd.ftitle = pdata.title.replace('#', ' ').replace('@', ' ');

    const porders: string[] = pdata.pageStructure[0].items;
    gd.pageorder = porders.map(p => p.trim());

    const newItems: any[] = [];
    const fpnews: NewsItem[] = [];

    for (const porder of gd.pageorder) {
      if (porder === "جديدترين مطالب") {
        for (const nitem of pdata.newItems) {
          const newItem = { index: nitem.index, title: nitem.title, items: <any[]>[] };
          for (const kitem of nitem.items) {
            newItem.items.push({
              id: kitem.id, title: kitem.title, date: kitem.date,
              link: "/group/content/" + tid + "/" + kitem.id
            });
          }
          newItems.push(newItem);
        }
      } else if (porder === "اخبار صفحه نخست") {
        for (const nsitem of pdata.newsItems) {
          const item = new NewsItem();
          item.tid = tid;
          item.id = nsitem.id;
          item.title = nsitem.title;
          item.abstract = nsitem.nabstract;
          item.password = nsitem.password;
          item.date = nsitem.date;
          item.img = this.utilService.getThumbnail(nsitem.img, false);
          fpnews.push(item);
        }
      }
    }

    gd.newItems = this.utilService.clone(newItems);
    gd.fpnews = this.utilService.clone(fpnews);

    this.currentTid = tid;
  }
}