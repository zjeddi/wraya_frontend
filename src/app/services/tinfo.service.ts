import { UtilService } from './util.service';
import { Injectable } from '@angular/core';
import { SecurityService } from './security.service';
import { SocialLinks } from '../models/social-links.model';
import { PicItem } from '../models/pic-item.model';
import { NewsMetaItem } from '../models/news/news-meta-item.model';
import { BirthDate } from '../models/birth-date.model';
import { AlbumItem } from '../models/album-item.model';
import { FriendItem } from '../models/friend-item.model';
import { AdvItem } from '../models/adv-item.model';
import { LibGroup } from '../models/lib-group.model';
import { Counter } from '../models/counter.model';
import { GroupItem } from '../models/group-item.model';
import { VoteItem } from '../models/vote-item.model';
import { ConstantService } from './constant.service';
import { ChannelItem } from '../models/channel-item.model';

@Injectable({
  providedIn: 'root'
})

export class TinfoService {
  constructor(private securityService: SecurityService,
    private constantService: ConstantService,
    private utilService: UtilService) { }

  getPageData(tinfo: any, page: string): string {
    if (page === "reg") {
      return this.securityService.decode_b64(tinfo.regpage);
    } else if (page === "japp") {
      return this.securityService.decode_b64(tinfo.japppage);
    } else if (page === "htm") {
      return this.securityService.decode_b64(tinfo.htm);
    }

    return "";
  }

  getManagerNote(mnotes: string): string {
    return this.utilService.nextlinetoBR(mnotes);
  }

  getLibGroups(tinfo: any): LibGroup[] {
    if (tinfo.lib) {
      return tinfo.lib;
    } else {
      return [];
    }
  }

  getDates(tinfo: any): any {
    return this.utilService.clone(tinfo.dates);
  }

  getGroups(tinfo: any): GroupItem[] {
    try {
      if (tinfo.fpgroups) {
        let ret = [];
        for (let i = 0; i < tinfo.fpgroups.length; i++) {
          let group = tinfo.fpgroups[i];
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
      //console.log((ex as Error).message);
      return [];
    }
  }

  getChannels(tinfo: any): ChannelItem[] {
    try {
      if (tinfo.fpchannels) {
        let ret = [];
        for (let i = 0; i < tinfo.fpchannels.length; i++) {
          let channel = tinfo.fpchannels[i];
          let citem: ChannelItem = new ChannelItem();
          citem.title = channel.title;
          let cicon = channel.icon;
          if (!cicon) {
            cicon = "00000";
          }
          citem.icon = cicon;
          citem.link = channel.link;
          ret.push(channel);
        }
        return ret;
      } else {
        return [];
      }
    } catch(ex) {
      //console.log((ex as Error).message);
      return [];
    }
  }

  getCalendarItems(tinfo: any): string[] {
    let ret: Array<string> = [];
    try {
      if (tinfo.calendar) {
        let calendarItems = tinfo.calendar;
        for (let i = 0; i < calendarItems.length; i++) {
          ret.push(this.securityService.decode_b64(calendarItems[i].title));
        }
      }
    } catch(ex) {
      //console.log((ex as Error).message);
    }

    return ret;
  }

  getCounter(tinfo: any): Counter {
    if (tinfo.counters) {
      return this.utilService.clone(tinfo.counters.visits);
    } else {
      return new Counter();
    }
  }

  getSocialLinks(tinfo: any): SocialLinks {
    let ret = new SocialLinks();
    try {
      if (tinfo.config.contact) {
        this.utilService.copyElements(tinfo.config.contact, ret);
      }
    } catch(ex) {
      //console.log((ex as Error).message);
    }
    return ret;
  }

  getFirstPageNews(tinfo: any): NewsMetaItem[] {
    let ret: Array<NewsMetaItem> = [];
    try {
      if (tinfo.fpnews) {
        let fpnews = tinfo.fpnews;
        for (let i = 0; i < fpnews.length; i++) {
          let nitem: NewsMetaItem = new NewsMetaItem();
          nitem.id = fpnews[i].id;
          nitem.date = fpnews[i].date;
          nitem.title = this.securityService.decode_b64(fpnews[i].title);
          nitem.content = this.securityService.decode_b64(fpnews[i].abstract);
          nitem.thumbnail = this.utilService.getThumbnail(fpnews[i].img, true);
          nitem.alt = "رايامدرسه : " + nitem.title;
          nitem.link = "/content/" + nitem.id;;

          ret.push(nitem);
        }
      }
    } catch(ex) {
      console.log((ex as Error).message);
    }

    return ret;
  }

  getFirstPagePics(tinfo: any): PicItem[] {
    if (tinfo.fppics) {
      return this.utilService.clone(tinfo.fppics);
    } else {
      return [];
    }
  }

  getBirthdates(tinfo: any): BirthDate[] {
    let bdates: BirthDate[] = [];
    try
    {
      if (tinfo.bdates) {
        for (let i = 0; i < tinfo.bdates.length; i++) {
          let bdate = new BirthDate();
          bdate.name = this.securityService.decode_b64(tinfo.bdates[i].name);
          bdate.family = this.securityService.decode_b64(tinfo.bdates[i].family);
          bdate.img = tinfo.bdates[i].img;
          if (!bdate.img) {
            bdate.img = this.constantService.images.emptyImage;
          }
          bdate.bdate = tinfo.bdates[i].bdate;
          bdates.push(bdate);
        }
      }
    } catch(ex) {
      console.log((ex as Error).message);
    }

    return bdates;
  }

  getFirstPageAlbums(tinfo: any): AlbumItem[] {
    if (tinfo.fpalbums) {
      return this.utilService.clone(tinfo.fpalbums);
    } else {
      return [];
    }
  }

  getFriends(tinfo: any): FriendItem[] {
    let ret: Array<FriendItem> = [];
    try {
      if (tinfo.advs) {
        let advs = tinfo.advs;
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
      //console.log((ex as Error).message);
    }
    return ret;
  }

  getAdvs(tinfo: any, tprefix: string, path: string): AdvItem[] {
    let ret: Array<AdvItem> = [];
    try {
      if (tinfo.advs) {
        let advs = tinfo.advs;
        for (let i = 0; i < advs.length; i++) {
          if (advs[i].type === 1) {
            let aitem = new AdvItem();
            aitem.id = advs[i].id;
            aitem.ftitle = advs[i].ftitle;         
            aitem.etitle = advs[i].etitle;         
            aitem.url = advs[i].url;
            aitem.order = advs[i].order;
            aitem.route = (aitem.url.indexOf("http") < 0);
            aitem.img = path + aitem.id + ".jpg";

            ret.push(aitem);
          }
        }
      } 
    } catch(ex) {
      //console.log((ex as Error).message);
    }
    return ret;
  }

  getVote(tinfo: any): VoteItem {
    let vote = new VoteItem();
    try {
      if (tinfo.votes.length > 0) {
        const v = tinfo.votes[0];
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
      //console.log((ex as Error).message);
    }

    return vote;
  }
}
