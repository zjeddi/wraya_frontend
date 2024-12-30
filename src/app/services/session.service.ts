import { SecurityService } from './security.service';
import { BootstrapData } from './../models/bootstrap/bootstrap-data.model';
import { DeviceType } from './../models/enums/DeviceType';
import { UtilService } from './util.service';
import { Injectable } from '@angular/core';
import { ItemService } from './item.service';
import { ExternalItemService } from './external-item.service';
import { TinfoService } from './tinfo.service';
import { SessionData } from '../models/common/session-data.model';
import { GroupData } from '../models/common/group-data.model';
import { MapLinks } from '../models/bootstrap/map-links.model';

@Injectable({
  providedIn: 'root'
})
export class SessionService {
  data: SessionData = new SessionData();
  groupData: GroupData = new GroupData();
  mapLinks: MapLinks = new MapLinks();

  constructor(private utilService: UtilService, 
    private ItemService: ItemService,
    private externalItemService: ExternalItemService,
    private tinfoService: TinfoService) { }

  setPageVisibleColumns(top: boolean, first: boolean, left: boolean, center: boolean, right: boolean, last: boolean, btm: boolean, groupId: string = "") {
      let topRow = document.getElementById("topRow");
      let firstRow = document.getElementById("firstRow");
      let leftRow = document.getElementById("leftRow");
      let centerRow = document.getElementById("centerRow");
      let rightRow = document.getElementById("rightRow");
      let lastRow = document.getElementById("lastRow");
      let btmRow = document.getElementById("btmRow");
      if (topRow) {
        topRow.style.display = top ? "inline" : "none";
      }
      if (firstRow) {
        firstRow.style.display = first ? "inline" : "none";
      }
      if (leftRow) {
        leftRow.style.display = left ? "inline" : "none";
      }
      if (centerRow) {
        centerRow.style.display = center ? "inline" : "none";
      }
      if (rightRow) {
        rightRow.style.display = right ? "inline" : "none";
      }
      if (lastRow) {
        lastRow.style.display = last ? "inline" : "none";
      }
      if (btmRow) {
        btmRow.style.display = btm ? "inline" : "none";
      }
  
      groupId = (groupId === "-") ? "" : groupId;
      if (groupId) {
        this.groupData.encId = groupId;
        this.mapLinks.item2.link = "/firstpage";
      } else {
        this.groupData.clear();
        this.mapLinks.item2.link = "";
      }

      window.scrollTo(0,1);
  }
  
  loadData(bootstrapData: BootstrapData, deviceType: DeviceType) {
    const tinfo: any = JSON.parse(bootstrapData.tinfo);
    this.setConfig(bootstrapData, tinfo);
    this.setExternalData(tinfo);
    this.data.islides = this.setSlides(bootstrapData, "islides");
    this.data.dimages = this.setSlides(bootstrapData, "dimages");
    this.utilService.copySelectedElements(bootstrapData, this.data, 
      ["sideitems", "theme", "title", "ftitle", "mapLinks"]);
    this.data.menus = bootstrapData.menus;
    this.data.htm = bootstrapData.htm;
    this.data.date = this.tinfoService.getDates(tinfo);
    this.data.vote = this.tinfoService.getVote(tinfo);
    this.data.advs = this.tinfoService.getAdvs(tinfo, this.data.config.tprefix);
    this.data.counter = this.tinfoService.getCounter(tinfo);
    this.data.bdates = this.tinfoService.getBirthdates(tinfo);
    this.data.friends = this.tinfoService.getFriends(tinfo);
    this.data.libGroups = this.tinfoService.getLibGroups(tinfo);
    this.data.groups = this.tinfoService.getGroups(tinfo);
    this.data.calendarItems = this.tinfoService.getCalendarItems(tinfo);
    this.data.contactInfo = this.tinfoService.getContact(tinfo);
    this.data.socialLinks = this.tinfoService.getSocialLinks(tinfo);
    this.data.fpnews = this.tinfoService.getFirstPageNews(tinfo);
    this.data.headlines = bootstrapData.headlines;
    this.data.fppics = this.tinfoService.getFirstPagePics(tinfo);
    this.data.fpalbums = this.tinfoService.getFirstPageAlbums(tinfo);
    this.utilService.copyElements(bootstrapData.sregdata, this.data.sregdata);
    this.utilService.copyElements(bootstrapData.jappdata, this.data.jappdata);
    this.data.sregdata.context = this.tinfoService.getPageData(tinfo, "reg");
    this.data.jappdata.context = this.tinfoService.getPageData(tinfo, "japp");
    this.setMapLinks(bootstrapData.maplinks);
    this.setItems(tinfo, bootstrapData, deviceType);

    /**this.cacheService.setBoostrapData(this.datjappdataa);**/
    this.data.loaded = true;
  }

  private setExternalData(tinfo: any) {
    this.data.occasions = this.externalItemService.getOccasions(tinfo.externaldata.occasion, this.data.config.gender, this.data.config.complextype, this.data.config.tprefix);
    this.data.quranNews = this.externalItemService.getNews(tinfo.externaldata.qurannews);
    this.data.artNews = this.externalItemService.getNews(tinfo.externaldata.artnnews);
    this.data.healthNews = this.externalItemService.getNews(tinfo.externaldata.healthnews);
    this.data.sportNews = this.externalItemService.getNews(tinfo.externaldata.sportnews);
    this.data.itNews = this.externalItemService.getNews(tinfo.externaldata.itnews);
    this.data.tebyaanKidNews = this.externalItemService.getNews(tinfo.externaldata.tebyankidnews);
    this.data.foodNews = this.externalItemService.getNews(tinfo.externaldata.foodnews);
    this.data.sanjeshNews = this.externalItemService.getNews(tinfo.externaldata.sanjeshnews);
    this.data.eduNews = this.externalItemService.getNews(tinfo.externaldata.edunews);
    this.data.sresearchNews = this.externalItemService.getNews(tinfo.externaldata.studentresearchnews);
    this.data.teams = this.externalItemService.getLigbartarData(tinfo.externaldata.ligbartar);
    this.data.molaviPoem = this.externalItemService.getPoem(tinfo.externaldata.molavipoems, "molavi");
    this.data.sadiPoem = this.externalItemService.getPoem(tinfo.externaldata.sadipoems, "sadi");
    this.data.hafezPoem = this.externalItemService.getPoem(tinfo.externaldata.hafezpoems, "hafez");
    this.data.ayeh = this.externalItemService.getAyeh(tinfo.externaldata.ayeh);
    this.data.hadis = this.externalItemService.getHadis(tinfo.pagedata.hadis);
    this.data.verbose = this.externalItemService.getVerbose(tinfo.pagedata.verbose);
    this.data.joke = this.externalItemService.getJoke(tinfo.pagedata.joke);
    this.data.quotation = this.externalItemService.getQuotation(tinfo.pagedata.successquote);
    this.data.successQuotation = this.externalItemService.getSuccessQuotation(tinfo.pagedata.successquote);
    this.data.mashahir = this.externalItemService.getMashahir(tinfo.pagedata.mashahir);
    this.data.pray = this.externalItemService.getPray(tinfo.pagedata.praydata);
    this.data.weather = this.externalItemService.getWeather(tinfo.pagedata.weatherdata);
  }
  
  setItems(tinfo: any, bootstrapData: BootstrapData, deviceType: DeviceType) {
    try {
      for (let i = 0; i < bootstrapData.litems.length; i++) {
        if (bootstrapData.litems[i]) {
          if (deviceType == DeviceType.MOBILE) {
            this.data.ritems.push(bootstrapData.litems[i]);
          } else {
            this.data.litems.push(bootstrapData.litems[i]);
          }   
        }
      }
      for (let i = 0; i < bootstrapData.ritems.length; i++) {
        if (bootstrapData.ritems[i]) {
          this.data.ritems.push(bootstrapData.ritems[i]);    
        }
      }

      for (let i = 0; i < this.data.litems.length; i++) {
        if (this.data.litems[i]) {
          this.ItemService.processSideItem(this.data.litems[i], this);
        } else {
          this.data.litems[i]
        }
      }
      for (let i = 0; i < this.data.ritems.length; i++) {
        this.ItemService.processSideItem(this.data.ritems[i], this);
      }

      let pstructures = tinfo.pagedata.pagestructure;
      for (let i = 0; i < pstructures.length; i++) {
        let pstructure = pstructures[i];
        if (pstructure.label === "بالای صفحه") {
          this.data.toporder = this.getRowItems(pstructure.items);
        }
        else if (pstructure.label === "رديف اول") {
          this.data.firstroworder = this.getRowItems(pstructure.items);
        }
        else if (pstructure.label === "رديف آخر") {
          this.data.lastroworder = this.getRowItems(pstructure.items);
        }
        else if (pstructure.label === "انتهای صفحه") {
          this.data.bottomorder = this.getRowItems(pstructure.items);
        }
        else if (pstructure.label === "ستون وسط") {
          this.data.pageorder = this.getRowItems(pstructure.items);
        }
      }

      this.data.managernotes = this.tinfoService.getManagerNote(bootstrapData.managernotes);
    } catch(ex) {
      console.log((ex as Error).message);
    }
  }

  getRowItems(items: Array<any>): Array<string> {
    let ret: Array<string> = [];
    try {
      for (let i = 0; i < items.length; i++) {
        let addItem: boolean = true;
        const str = items[i].trim();
        if (str === "نظرسنجی") {
          addItem = (this.data.vote.id !== "");
        } else if (str === "تصاوير مناسبت روز") {
          addItem = (this.data.occasions.length > 0);
        } else if (str === "اخبار صفحه نخست") {
          addItem = (this.data.fpnews.length > 0);
        } else if (str === "اسلايد جديدترين عکسها") {
          addItem = (this.data.fppics.length > 0);
        } else if (str === "اسلايد امکانات مدرسه") {
          addItem = (this.data.islides.length > 0);
        } else if (str === "تصاوير روز") {
          addItem = (this.data.dimages.length > 0);
        } else if (str === "سايت دوستان") {
          addItem = (this.data.friends.length > 0);
        }  else if (str === "تبريک تولد") {
          addItem = (this.data.bdates.length > 0);
        } else if (str === "تبليغات") {
          addItem = (!this.data.app && this.data.advs.length > 0);
        }  else if (str === "ليست گروهها") {
          addItem = (this.data.groups.length > 0);
        } else if (!this.data.app && str === "اخبار قرآنی") {
          addItem = (!this.data.app && this.data.quranNews.length > 0);
        } else if (!this.data.app && str === "اخبار آموزش پرورش") {
          addItem = (!this.data.app && this.data.eduNews.length > 0);
        } else if (str === "اخبار سازمان سنجش") {
          addItem = (!this.data.app && this.data.sanjeshNews.length > 0);
        } else if (str === "پژوهشهای دانش آموزی") {
          addItem = (!this.data.app && this.data.sresearchNews.length > 0);
        } else if (str === "اخبار کودک و نوجوان") {
          addItem = (!this.data.app && this.data.tebyaanKidNews.length > 0);
        } else if (str === "اخبار پزشکي و سلامت") {
          addItem = (!this.data.app && this.data.healthNews.length > 0);
        } else if (str === "اخبار تغذيه و آشپزی") {
          addItem = (!this.data.app && this.data.foodNews.length > 0);
        } else if (str === "اخبار هنري") {
          addItem = (!this.data.app && this.data.artNews.length > 0);
        } else if (str === "اخبار دنياي فن آوري") {
          addItem = (!this.data.app && this.data.itNews.length > 0);
        } else if (str === "اخبار ورزشي") {
          addItem = (!this.data.app && this.data.sportNews.length > 0);
        } else if (str === "نقشه سايت") {
          addItem = (this.data.contactInfo.hasGeoInfo);
        } else if (str === "اوقات شرعي") {
          addItem = (!this.data.app && this.data.contactInfo.hasGeoInfo);
        } else if (str === "عبارت بسم الله الرحمن الرحيم") {
          addItem = !this.data.app; 
        } else if (str === "عبارت به نام خدا") {
          addItem = !this.data.app; 
        } else if (str === "عبارت صلوات") {
          addItem = !this.data.app; 
        } else if (str === "لينک صفحه پيش ثبت نام") {
          addItem = !this.data.app; 
        } else if (str === "لينک صفحه آلبوم") {
          addItem = !this.data.app; 
        } else if (str === "لينک صفحه دستاوردها") {
          addItem = !this.data.app; 
        } else if (str === "لينک صفحه پيش ثبت نام") {
          addItem = !this.data.app; 
        } else if (str === "لينک صفحه تماس با ما") {
          addItem = !this.data.app; 
        }
        
        if (addItem) {
          ret.push(str);
        }
      }
    } catch(ex) {
      console.log((ex as Error).message);
    }

    return ret;
  }
  
  setConfig(bootstrapData: BootstrapData, tinfo: any) {
    try {
      this.utilService.copyElements(bootstrapData, this.data.config);
      this.data.config.schoolurl = bootstrapData.url;
      this.data.config.url = this.utilService.extractDomainUrl(this.data.config.schoolurl);
      this.data.config.id = bootstrapData.sid;
      this.data.config.id = bootstrapData.sid;
      const tp = this.data.config.tprefix;
      if (tp.indexOf("PS") === 0) this.data.config.semesters = [{ title: "پيش دبستان", code: "0" }];
      else if (tp.indexOf("S") === 0) this.data.config.semesters = [{ title: "پيش دبستان", code: "0" }, { title: "پايه اول", code: "1" }, { title: "پايه دوم", code: "2" }, { title: "پايه سوم", code: "3" }, { title: "پايه چهارم", code: "4" }, { title: "پايه پنجم", code: "5" }, { title: "پايه ششم", code: "6" }];
      else if (tp.indexOf("G") === 0) this.data.config.semesters = [{ title: "پايه هفتم", code: "7" }, { title: "پايه هشتم", code: "8" }, { title: "پايه نهم", code: "9" }];
      else if (tp.indexOf("H") === 0) this.data.config.semesters = [{ title: "پايه دهم", code: "10" }, { title: "پايه يازدهم", code: "11" }, { title: "پايه دوازدهم", code: "12" }];
      this.data.config.courses = bootstrapData.egroups.split(';').filter(function (v) { return v !== '' });
      this.data.config.finance.terminalInfos = this.utilService.clone(tinfo.pagedata.config.terminalInfos);
      this.data.config.food.foodSetting = JSON.parse(tinfo.pagedata.config.foodSetting);
    } catch(ex) {
      console.log((ex as Error).message);     
    }
  }

  setSlides(bootstrapData: BootstrapData, type: string): any {
    try {
      let slides: Array<any> = [];
      if (type == "islides") {
        slides = JSON.parse(bootstrapData.islides.toString());
      } else if (type == "dimages") {
        slides = JSON.parse(bootstrapData.dimages.toString());
      } else if (type == "hslides") {
        slides = JSON.parse(bootstrapData.hslides.toString());
      }
      let ret = [];
      for (let i = 0; i < slides.length; i++) {
        let slide = slides[i];
        if (slide) {
          if (slide.img) {
            ret.push(slide);
          }
        }
      }
      return ret;
    } catch(ex) {
      console.log((ex as Error).message);
      return [];
    }
  }

  setMapLinks(maplinks: MapLinks) {
    try {
      this.mapLinks.item0.title = maplinks.item0.title;
      this.mapLinks.item0.link = maplinks.item0.link;
      this.mapLinks.item1.title = maplinks.item1.title;
      this.mapLinks.item1.link = maplinks.item1.link;
      this.mapLinks.item2.title = maplinks.item2.title;
      this.mapLinks.item2.link = maplinks.item2.link;
    } catch {
    }
  }
}
