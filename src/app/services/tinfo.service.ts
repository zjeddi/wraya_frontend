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
import { GroupItem } from '../models/group-item.model';
import { VoteItem } from '../models/vote-item.model';
import { ConstantService } from './constant.service';

@Injectable({
  providedIn: 'root'
})

export class TinfoService {
  constructor(private securityService: SecurityService,
    private constantService: ConstantService,
    private utilService: UtilService) { }

  getPageData(tinfo: any, page: string): string {
    if (page === "reg") {
      return this.securityService.decode_b64(tinfo.pagedata.regpage);
    } else if (page === "japp") {
      return this.securityService.decode_b64(tinfo.pagedata.japppage);
    }

    return "";
  }

  getDailyNote(dnotes: string): string {
    let ret = JSON.parse(dnotes);
    ret.yexperience = parseInt(ret.yexperience);
    ret.student = parseInt(ret.student);
    ret.alumni = parseInt(ret.alumni);
    ret.staff = parseInt(ret.staff);
    ret.olympiad = parseInt(ret.olympiad);
    ret.university = parseInt(ret.university);
    ret.area = parseInt(ret.area);
    ret.olympiadgold = parseInt(ret.olympiadgold);
    ret.olympiadsilver = parseInt(ret.olympiadsilver);
    ret.conquereonedigit = parseInt(ret.conquereonedigit);
    ret.conqueretwodigit = parseInt(ret.conqueretwodigit);
    ret.conquerethreedigit = parseInt(ret.conquerethreedigit);
    ret.area = parseInt(ret.area);
    return ret;
  }

  getManagerNote(mnotes: string): string {
    if ((mnotes.startsWith("DECODE_"))) {
      return  this.securityService.decode_b64(mnotes.substring(7));
    } else {
      return this.utilService.nextlinetoBR(mnotes);
    }
  }

  getLibGroups(tinfo: any): LibGroup[] {
    if (tinfo.pagedata.lib) {
      return tinfo.pagedata.lib;
    } else {
      return [];
    }
  }

  getDates(tinfo: any): any {
    return this.utilService.clone(tinfo.pagedata.dates);
  }

  getGroups(tinfo: any): GroupItem[] {
    try {
      if (tinfo.pagedata.fpgroups) {
        let ret = [];
        for (let i = 0; i < tinfo.pagedata.fpgroups.length; i++) {
          let group = tinfo.pagedata.fpgroups[i];
          let gitem: GroupItem = new GroupItem();
          gitem.id = group.id;
          gitem.title = this.securityService.decode_b64(group.fname);
          let gicon = group.icon;
          if (!gicon) {
            gicon = "00000";
          }
          gitem.icon = gicon;
          gitem.web = group.web;
          ret.push(gitem);
        }
        return ret;
      } else {
        return [];
      }
    } catch(ex) {
      console.log((ex as Error).message);
      return [];
    }
  }

  getCalendarItems(tinfo: any): string[] {
    let ret: Array<string> = [];
    try {
      if (tinfo.pagedata.calendar) {
        let calendarItems = tinfo.pagedata.calendar;
        for (let i = 0; i < calendarItems.length; i++) {
          ret.push(this.securityService.decode_b64(calendarItems[i].title));
        }
      }
    } catch(ex) {
      console.log((ex as Error).message);
    }

    return ret;
  }

  getCounter(tinfo: any): Counter {
    if (tinfo.pagedata.counters) {
      return this.utilService.clone(tinfo.pagedata.counters.visits);
    } else {
      return new Counter();
    }
  }

  getContact(tinfo: any): ContactInfo {
    let ret: ContactInfo = new ContactInfo();
    try {
      if (tinfo.pagedata.contact) {
        this.utilService.copyElements(tinfo.pagedata.contact, ret);
      }
    } catch(ex) {
      console.log((ex as Error).message);
    }
    return ret;
  }

  getSocialLinks(tinfo: any): SocialLinks {
    let ret = new SocialLinks();
    try {
      if (tinfo.pagedata.contact) {
        this.utilService.copyElements(tinfo.pagedata.contact, ret);
      }
    } catch(ex) {
      console.log((ex as Error).message);
    }
    return ret;
  }

  getFirstPageNews(tinfo: any): NewsItem[] {
    let ret: Array<NewsItem> = [];
    try {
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
    } catch(ex) {
      console.log((ex as Error).message);
    }

    return ret;
  }

  getFirstPagePics(tinfo: any): PicItem[] {
    if (tinfo.pagedata.fppics) {
      return this.utilService.clone(tinfo.pagedata.fppics);
    } else {
      return [];
    }
  }

  getBirthdates(tinfo: any): BirthDate[] {
    let bdates: BirthDate[] = [];
    try
    {
      if (tinfo.pagedata.bdates) {
        for (let i = 0; i < tinfo.pagedata.bdates.length; i++) {
          let bdate = new BirthDate();
          bdate.name = this.securityService.decode_b64(tinfo.pagedata.bdates[i].name);
          bdate.family = this.securityService.decode_b64(tinfo.pagedata.bdates[i].family);
          bdate.img = tinfo.pagedata.bdates[i].img;
          if (!bdate.img) {
            bdate.img = this.constantService.images.emptyImage;
          }
          bdate.bdate = tinfo.pagedata.bdates[i].bdate;
          bdates.push(bdate);
        }
      }
    } catch(ex) {
      console.log((ex as Error).message);
    }

    return bdates;
  }

  getFirstPageAlbums(tinfo: any): AlbumItem[] {
    if (tinfo.pagedata.fpalbums) {
      return this.utilService.clone(tinfo.pagedata.fpalbums);
    } else {
      return [];
    }
  }

  getFriends(tinfo: any): FriendItem[] {
    let ret: Array<FriendItem> = [];
    try {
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
            fitem.route = (fitem.url.indexOf("http") < 0);

            ret.push(fitem);
          }
        }
      }
    } catch(ex) {
      console.log((ex as Error).message);
    }
    return ret;
  }

  getAdvs(tinfo: any, tprefix: string): AdvItem[] {
    let ret: Array<AdvItem> = [];
    try {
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
    } catch(ex) {
      console.log((ex as Error).message);
    }
    return ret;
  }

  getVote(tinfo: any): VoteItem {
    let vote = new VoteItem();
    try {
      if (tinfo.pagedata.votes.length > 0) {
        const v = tinfo.pagedata.votes[0];
        vote.id = v.id;
        vote.title = v.title;
        vote.maxAnswers = v.maxAnswers;
        vote.showResult = v.showResult;
        vote.answers = v.answers.slice();
        for (let i = v.answers.length - 1; i >= 0 ; i--) {
            let answer = v.answers[i].trim();
            if (answer) {
              vote.answers[i] = answer;
            } else {
              vote.answers.splice(i, 1);
            }
        }
      }
    } catch(ex) {
      console.log((ex as Error).message);
    }

    return vote;
  }
}
