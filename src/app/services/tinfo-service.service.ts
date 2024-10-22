import { WebService } from './web.service';
import { UtilService } from './util.service';
import { Injectable } from '@angular/core';
import { SecurityService } from './security.service';
import { ContactInfo } from '../models/contact-info.model';
import { SocialLinks } from '../models/social-links.model';
import { PicItem } from '../models/pic-item.model';
import { NewsItem } from '../models/news/news-item.model';
import { BirthDate } from '../models/birth-date.model';
import { AlbumItem } from '../models/album-item.model';
import { FriendItem } from '../models/friend-item.model';
import { AdvItem } from '../models/adv-item.model';
import { LibGroup } from '../models/lib-group.model';
import { Counter } from '../models/counter.model';

@Injectable({
  providedIn: 'root'
})

export class TinfoServiceService {

  constructor(private securityService: SecurityService,
    private utilService: UtilService) { }

  getPageData(tinfo: any, page: string): string {
    let ret = "";
    if (page === "reg") {
      ret = tinfo.regpage;
    } else if (page === "japp") {
      ret = tinfo.japppage;
    }

    return ret;
  }

  getLibGroups(tinfo: any): LibGroup[] {
    if (tinfo.pagedata.lib) {
      return tinfo.pagedata.lib;
    } else {
      return [];
    }
  }

  getCalendarItems(tinfo: any): string[] {
    let ret: Array<string> = [];
    if (tinfo.pagedata.calendar) {
      let calendarItems = tinfo.pagedata.calendar;
      for (let i = 0; i < calendarItems.length; i++) {
        ret.push(this.securityService.decode_b64(calendarItems[i].title));
      }
    }

    return ret;
  }

  getCounter(tinfo: any): Counter {
    if (tinfo.pagedata.counters) {
      return tinfo.pagedata.counters.visits;
    } else {
      return new Counter();
    }
  }

  getContact(tinfo: any): ContactInfo {
    let ret: ContactInfo = new ContactInfo();
    if (tinfo.pagedata.contact !== undefined) {
      this.utilService.copyElements(tinfo.pagedata.contact, ret);
    }
    return ret;
  }

  getSocialLinks(tinfo: any): SocialLinks {
    let ret = new SocialLinks();
    if (tinfo.pagedata.contact) {
      this.utilService.copyElements(tinfo.pagedata.contact, ret);
    }
    return ret;
  }

  getFirstPageNews(tinfo: any): NewsItem[] {
    let ret: Array<NewsItem> = [];
    if (tinfo.pagedata.fpnews) {
      let fpnews = tinfo.pagedata.fpnews;
      for (let i = 0; i < fpnews.length; i++) {
        let nitem: NewsItem = new NewsItem();
        nitem.id = fpnews[i].id;
        nitem.date = fpnews[i].date;
        nitem.title = this.securityService.decode_b64(fpnews[i].title);
        nitem.abstract = this.securityService.decode_b64(fpnews[i].abstract);
        nitem.img = this.utilService.getThumbnail(fpnews[i].img, true);

        ret.push(nitem);
      }
    }

    return ret;
  }

  getFirstPagePics(tinfo: any): PicItem[] {
    if (tinfo.pagedata.fppics) {
      return tinfo.pagedata.fppics;
    } else {
      return [];
    }
  }

  getBirthdates(tinfo: any): BirthDate[] {
    if (tinfo.pagedata.bdates) {
      return tinfo.pagedata.bdates;
    } else {
      return [];
    }
  }

  getFirstPageAlbums(tinfo: any): AlbumItem[] {
    if (tinfo.pagedata.fpalbums) {
      return tinfo.pagedata.fpalbums;
    } else {
      return [];
    }
  }

  getFriends(tinfo: any): FriendItem[] {
    let ret: Array<FriendItem> = [];
    if (tinfo.pagedata.advs) {
      let advs = tinfo.pagedata.advs;
      for (let i = 0; i < advs.length; i++) {
        if (advs[i].type === 0) {
          let fitem = new FriendItem();
          fitem.id = advs[i].id;
          fitem.ftitle = advs[i].ftitle;         
          fitem.etitle = advs[i].etitle;         
          fitem.url = advs[i].url;
          fitem.order = advs[i].order;
          fitem.route = (fitem.url.indexOf("http") === 0);

          ret.push(fitem);
        }
      }
    }
    return ret;
  }

  getAdvs(tinfo: any, tprefix: string): AdvItem[] {
    let ret: Array<AdvItem> = [];
    if (tinfo.pagedata.advs) {
      let advs = tinfo.pagedata.advs;
      for (let i = 0; i < advs.length; i++) {
        if (advs[i].type === 1) {
          let aitem = new AdvItem();
          aitem.id = advs[i].id;
          aitem.ftitle = advs[i].ftitle;         
          aitem.etitle = advs[i].etitle;         
          aitem.url = advs[i].url;
          aitem.order = advs[i].order;
          aitem.route = (aitem.url.indexOf("http") === 0);
          aitem.img = this.utilService.getFilePath("../T/" + tprefix + "/Advertise/" + aitem.id + ".jpg");

          ret.push(aitem);
        }
      }
    }
    return ret;
  }
}
