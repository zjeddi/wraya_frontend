import { CacheService } from './cache.service';
import { DeviceType } from './../models/enums/DeviceType';
import { UtilService } from './util.service';
import { Injectable } from '@angular/core';
import { ExternalItemService } from './external-item.service';
import { TinfoService } from './tinfo.service';
import { SessionData } from '../models/common/session-data.model';
import { GroupData } from '../models/common/group-data.model';

@Injectable({
  providedIn: 'root'
})
export class SessionService {
  data: SessionData = new SessionData();
  groupData: GroupData = new GroupData();
  STG_PATH = "https://stg1.webthinker.net";

  constructor(private utilService: UtilService, 
    private cacheService: CacheService,
    private externalItemService: ExternalItemService,
    private tinfoService: TinfoService) { }

  setPageVisibleColumns(top: boolean, header: boolean, first: boolean, left: boolean, center: boolean, right: boolean, last: boolean, btm: boolean, slogan: boolean, social: boolean, groupId: string = "") {
      let pageBody = document.getElementById("pageBody");
      let topRow = document.getElementById("topRow");
      let headerRow = document.getElementById("headerRow");
      let firstRow = document.getElementById("firstRow");
      let leftRow = document.getElementById("leftRow");
      let centerRow = document.getElementById("centerRow");
      let rightRow = document.getElementById("rightRow");
      let lastRow = document.getElementById("lastRow");
      let btmRow = document.getElementById("btmRow");
      let sloganRow = document.getElementById("sloganRow");
      let socialRow = document.getElementById("socialRow");

      this.data.homepage = top && header && first && left && center && right && last && btm && slogan && social;
      let fullscreen = !top && !header && !first && !left && center && !right && !last && !btm && !slogan && !social;

      if (topRow) {
        topRow.style.display = top ? "inline" : "none";
      }
      if (headerRow) {
        headerRow.style.display = header ? "inherit" : "none";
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
      if (sloganRow) {
        sloganRow.style.display = slogan ? "block" : "none";
      }
      if (socialRow) {
        socialRow.style.display = social ? "flex" : "none";
      }
  
      if (pageBody) {
        if (fullscreen) {
          pageBody.className = "FullscreenBody";
        } else {
          pageBody.className = "pageBody";
        }
      }

      groupId = (groupId === "-") ? "" : groupId;
      if (groupId) {
        this.groupData.encId = groupId;
        this.data.config.maplinks.item2.link = "/firstpage";
      } else {
        this.groupData.clear();
        this.data.config.maplinks.item2.link = "";
      }

      window.scrollTo(0,1);
  }

  loadAppData(ncounters: number) {
    this.data.app = true;
    let notifications = this.cacheService.getNotificationData();
    if (notifications)
    {
      this.data.notifications.copy(notifications); 
    }
    this.data.notifications.load(ncounters);
    this.cacheService.setNotificationData(this.data.notifications);
  }

  resetNotification(item: string) {
    this.data.notifications.reset(item);
    this.cacheService.setNotificationData(this.data.notifications);
  }

  loadData(bootstrapData: any, deviceType: DeviceType) {
    this.setConfig(bootstrapData);
    this.setExternalData(bootstrapData);
    this.data.config.islides = this.setSlides(bootstrapData, "islides");
    this.data.config.dimages = this.setSlides(bootstrapData, "dimages");
    this.data.config.prtitles = this.setPrTitles(bootstrapData);
    this.data.date = this.tinfoService.getDates(bootstrapData);
    this.data.vote = this.tinfoService.getVote(bootstrapData);
    this.data.advs = this.tinfoService.getAdvs(bootstrapData, this.data.config.tp, this.getStgPath("", "advertise", ""));
    this.data.counter = this.tinfoService.getCounter(bootstrapData);
    this.data.bdates = this.tinfoService.getBirthdates(bootstrapData);
    this.data.friends = this.tinfoService.getFriends(bootstrapData);
    this.data.libGroups = this.tinfoService.getLibGroups(bootstrapData);
    this.data.groups = this.tinfoService.getGroups(bootstrapData);
    this.data.calendarItems = this.tinfoService.getCalendarItems(bootstrapData);
    this.data.socialLinks = this.tinfoService.getSocialLinks(bootstrapData);
    this.data.fpnews = this.tinfoService.getFirstPageNews(bootstrapData);
    this.data.fppics = this.tinfoService.getFirstPagePics(bootstrapData);
    this.data.fpalbums = this.tinfoService.getFirstPageAlbums(bootstrapData);
    this.data.htm = this.tinfoService.getPageData(bootstrapData, "htm");
    this.data.sregdata.context = this.tinfoService.getPageData(bootstrapData, "reg");
    this.data.jappdata.context = this.tinfoService.getPageData(bootstrapData, "japp");
    this.data.appreciations.items = bootstrapData.appreciation;
    this.setItems(deviceType);

    this.data.loaded = true;
  }

  setPrTitles(bootstrapData: any): string[] {
    let ret = [];
    for (let i = 0; i < bootstrapData.config.prtitles.length; i++) {
      ret.push(bootstrapData.config.prtitles[i].split(':')[0]);
    }
    return ret;
  }

  private setExternalData(tinfo: any) {
    this.data.occasions = this.externalItemService.getOccasions(tinfo.occasion, this.data.config.gender.toString(), this.data.config.type, this.data.config.tp);
    this.data.quranNews = this.externalItemService.getNews(tinfo.qurannews);
    this.data.artNews = this.externalItemService.getNews(tinfo.artnnews);
    this.data.healthNews = this.externalItemService.getNews(tinfo.healthnews);
    this.data.sportNews = this.externalItemService.getNews(tinfo.sportnews);
    this.data.itNews = this.externalItemService.getNews(tinfo.itnews);
    this.data.kidNews = this.externalItemService.getNews(tinfo.tebyankidnews);
    this.data.foodNews = this.externalItemService.getNews(tinfo.foodnews);
    this.data.sanjeshNews = this.externalItemService.getNews(tinfo.sanjeshnews);
    this.data.eduNews = this.externalItemService.getNews(tinfo.edunews);
    this.data.sresearchNews = this.externalItemService.getNews(tinfo.studentresearchnews);
    this.data.teams = this.externalItemService.getLigbartarData(tinfo.ligbartar);
    this.data.ayeh = this.externalItemService.getAyeh(tinfo.ayeh);
    this.data.hadis = this.externalItemService.getHadis(tinfo.hadis);
    this.data.verbose = this.externalItemService.getVerbose(tinfo.verbose);
    this.data.joke = this.externalItemService.getJoke(tinfo.joke);
    this.data.quotation = this.externalItemService.getQuotation(tinfo.quotation);
    this.data.successQuotation = this.externalItemService.getSuccessQuotation(tinfo.successquote);
    this.data.mashahir = this.externalItemService.getMashahir(tinfo.mashahir);
    this.data.pray = this.externalItemService.getPray(tinfo.praydata);
    this.data.weather = this.externalItemService.getWeather(tinfo.weatherdata);
  }
  
  setItems(deviceType: DeviceType) {
    try {
      let pstructures = this.data.config.pagestructure;
      for (let i = 0; i < pstructures.length; i++) {
        let pstructure = pstructures[i];
        if (pstructure.label === "بالای صفحه") {
          this.data.toporder = this.getRowItems(pstructure.items, deviceType);
        }
        else if (pstructure.label === "رديف اول") {
          this.data.firstroworder = this.getRowItems(pstructure.items, deviceType);
        }
        else if (pstructure.label === "رديف آخر") {
          this.data.lastroworder = this.getRowItems(pstructure.items, deviceType);
        }
        else if (pstructure.label === "انتهای صفحه") {
          this.data.bottomorder = this.getRowItems(pstructure.items, deviceType);
        }
        else if (pstructure.label === "ستون وسط") {
          this.data.pageorder = this.getRowItems(pstructure.items, deviceType);
          if (deviceType != DeviceType.MOBILE) {
            this.data.pageorder =  this.alignCenterItems(this.data.pageorder);
          }
        }
        else if (pstructure.label === "ستون راست") {
          if (deviceType == DeviceType.MOBILE) {
            this.data.rightorder =  this.data.rightorder.concat(this.getRowItems(pstructure.items, deviceType));
          } else {
            this.data.leftorder = this.data.leftorder.concat(this.getRowItems(pstructure.items, deviceType));
          }
        }
        else if (pstructure.label === "ستون چپ") {
          this.data.rightorder = this.data.rightorder.concat(this.getRowItems(pstructure.items, deviceType));
        }
      }
    } catch(ex) {
      //console.log((ex as Error).message);
    }
  }
  alignCenterItems(pageorder: string[]): string[] {
    let links = ["لينک صفحه پيش ثبت نام", "لينک صفحه دعوت به همکاری", "لينک صفحه تماس با ما", "لينک صفحه آلبوم", "لينک صفحه دستاوردها"];
    let ret: string[] = [];
    let findex = -1;
    let plinks = [];
    for (let i = 0; i < pageorder.length; i++) {
      let item = pageorder[i];
      if (links.indexOf(item) >= 0) {
        plinks.push(item);
        if (findex < 0) {
          findex = i;
          ret.push(item);
        } else {
          findex++;
          ret.splice(findex, 0, item);
        }
      } else {
        ret.push(item);
      }
    }

    return ret;
  }

  getRowItems(items: Array<any>, deviceType: DeviceType): Array<string> {
    let ret: Array<string> = [];
    const appItems = ["ليست گروهها", "اخبار قرآنی", "اخبار سازمان سنجش", "پژوهشهای دانش آموزی", "اخبار پزشکي و سلامت",
      "اخبار تغذيه و آشپزی", "اخبار هنري", "اخبار دنياي فن آوري", "اخبار ورزشي", "نقشه سايت", "نمايش اوقات شرعي", "لطيفه روز",
      "ضرب المثل روز", "حديث روز", "آيه روز", "جدول ليگ برتر", "سخن مدير", "جمله موفقيت", "وضعيت آب و هوا"
    ];
    try {
      for (let i = 0; i < items.length; i++) {
        let addItem: boolean = true;
        const str = items[i].trim();
        if (str === "نظرسنجی") {
          addItem = (this.data.vote.title !== "");
        } else if (str === "شعار سال") {
          addItem = (deviceType !== DeviceType.MOBILE);
        } else if (str === "فال حافظ") {
          addItem = (deviceType !== DeviceType.MOBILE);
        } else if (str === "تصاوير مناسبت روز") {
          addItem = (this.data.occasions.length > 0);
        } else if (str === "اخبار صفحه نخست") {
          addItem = (this.data.fpnews.length > 0);
        } else if (str === "اسلايد جديدترين عکسها") {
          addItem = (this.data.fppics.length > 0);
        } else if (str === "اسلايد امکانات مدرسه") {
          addItem = (this.data.config.islides.length > 0);
        } else if (str === "تصاوير روز") {
          addItem = (this.data.config.dimages.length > 0);
        } else if (str === "سايت دوستان") {
          addItem = (this.data.friends.length > 0);
        }  else if (str === "تبريک تولد") {
          addItem = (this.data.bdates.length > 0);
        } else if (str === "تبليغات") {
          addItem = (this.data.advs.length > 0);
        }  else if (str === "ليست گروهها") {
          addItem = (this.data.groups.length > 0);
        } else if (str === "اخبار قرآنی") {
          addItem = (this.data.quranNews.length > 0);
        } else if (str === "اخبار آموزش پرورش") {
          addItem = (this.data.eduNews.length > 0);
        } else if (str === "اخبار سازمان سنجش") {
          addItem = (this.data.sanjeshNews.length > 0);
        } else if (str === "پژوهشهای دانش آموزی") {
          addItem = (this.data.sresearchNews.length > 0);
        } else if (str === "اخبار کودک و نوجوان") {
          addItem = (this.data.kidNews.length > 0);
        } else if (str === "اخبار پزشکي و سلامت") {
          addItem = (this.data.healthNews.length > 0);
        } else if (str === "اخبار تغذيه و آشپزی") {
          addItem = (this.data.foodNews.length > 0);
        } else if (str === "اخبار هنري") {
          addItem = (this.data.artNews.length > 0);
        } else if (str === "اخبار دنياي فن آوري") {
          addItem = (this.data.itNews.length > 0);
        } else if (str === "اخبار ورزشي") {
          addItem = (this.data.sportNews.length > 0);
        } else if (str === "نقشه سايت") {
          addItem = (this.data.config.contact.longitude !== "");
        } else if (str === "نمايش اوقات شرعي") {
          addItem = (this.data.config.contact.longitude !== "");
        } else if (str === "وضعيت آب و هوا") {
          addItem = (this.data.config.contact.longitude !== "");
        } else if (str === "لطيفه روز") {
          addItem = (this.data.joke.joke !== ""); 
        } else if (str === "ضرب المثل روز") {
          addItem = (this.data.verbose.verbose !== ""); 
        } else if (str === "حديث روز") {
          addItem = (this.data.hadis.hadis !== ""); 
        } else if (str === "جدول ليگ برتر") {
          addItem = (this.data.teams.length > 0);
        } else if (str === "جمله موفقيت") {
          addItem = (this.data.successQuotation.sokhan !== ""); 
        } else if (str === "سخني از بزرگان") {
          addItem = (this.data.quotation.sokhan !== ""); 
        } else if (str === "مشاهير") {
          //addItem = (this.data.mashahir.title !== "");
          addItem = false; 
        } else if (str === "ساعت و تاريخ") {
          if (deviceType === DeviceType.MOBILE) {
            addItem = (this.data.calendarItems.length > 0);
          } else {
            addItem = true;
          }
        } else if (str === "جدول اختياري يک") {
          addItem = (this.data.config.arbitrarytables[1].length > 10); 
        } else if (str === "جدول اختياري دو") {
          addItem = (this.data.config.arbitrarytables[3].length > 10); 
        } else if (str === "جدول اختياري سه") {
          addItem = (this.data.config.arbitrarytables[5].length > 10); 
        } else if (str === "جدول اختياري چهار") {
          addItem = (this.data.config.arbitrarytables[7].length > 10); 
        } else if (str === "جدول اختياري پنج") {
          addItem = (this.data.config.arbitrarytables[9].length > 10); 
        } else if (str === "شمارنده افتخارات مدرسه") {
          addItem = (this.data.config.schoolcounters.yexperience || this.data.config.schoolcounters.student || this.data.config.schoolcounters.tizhooshan
          || this.data.config.schoolcounters.alumni || this.data.config.schoolcounters.staff || this.data.config.schoolcounters.area 
          || this.data.config.schoolcounters.olympiad || this.data.config.schoolcounters.olympiadgold || this.data.config.schoolcounters.olympiadsilver
          || this.data.config.schoolcounters.university || this.data.config.schoolcounters.publicuniversity || this.data.config.schoolcounters.privateuniversity
          || this.data.config.schoolcounters.conquereonedigit || this.data.config.schoolcounters.conqueretwodigit || this.data.config.schoolcounters.conquerethreedigit 
          || this.data.config.schoolcounters.kharazmi || this.data.config.schoolcounters.qurancompetition || this.data.config.schoolcounters.mehrchallenge
          || this.data.config.schoolcounters.researchcompetition || this.data.config.schoolcounters.culturecompetition || this.data.config.schoolcounters.sportcompetition); 
        } else if (str.startsWith("سخني از")) {
          addItem = false;
        } else {
          addItem = true;
        }
        
        if (addItem) {
          ret.push(str);
          if (appItems.indexOf(str) >= 0) {
            this.data.appItems.push(str);
          }
        }
      }
    } catch(ex) {
      //console.log((ex as Error).message);
    }

    return ret;
  }
  
  setConfig(bootstrapData: any) {
    try {
      this.utilService.copyElements(bootstrapData.config, this.data.config);
      this.data.config.managernotes = bootstrapData.config.managernotes.split(/\n/g); // this.tinfoService.getManagerNote(bootstrapData.config.managernotes);
      this.data.config.slogan = bootstrapData.config.slogan;
      this.data.config.regitems = bootstrapData.config.regitems;
      this.data.config.jappitems = bootstrapData.config.jappitems;
      this.data.config.schoolcounters = bootstrapData.config.schoolcounters;
      this.data.config.finance.terminalInfos = this.utilService.clone(bootstrapData.config.terminalinfos);
      this.data.config.food.foodSetting = this.utilService.clone(bootstrapData.config.foodsetting);
      this.data.config.schoolurl = this.data.config.url;
      this.data.config.url = this.utilService.extractDomainUrl(this.data.config.schoolurl);
      const tp = this.data.config.tp;
      if (tp.indexOf("PS") === 0) this.data.config.semesters = [{ title: "پيش دبستان", code: "0" }];
      else if (tp.indexOf("S") === 0) this.data.config.semesters = [{ title: "پيش دبستان", code: "0" }, { title: "پايه اول", code: "1" }, { title: "پايه دوم", code: "2" }, { title: "پايه سوم", code: "3" }, { title: "پايه چهارم", code: "4" }, { title: "پايه پنجم", code: "5" }, { title: "پايه ششم", code: "6" }];
      else if (tp.indexOf("G") === 0) this.data.config.semesters = [{ title: "پايه هفتم", code: "7" }, { title: "پايه هشتم", code: "8" }, { title: "پايه نهم", code: "9" }];
      else if (tp.indexOf("H") === 0) this.data.config.semesters = [{ title: "پايه دهم", code: "10" }, { title: "پايه يازدهم", code: "11" }, { title: "پايه دوازدهم", code: "12" }];
      this.data.config.courses = this.data.config.egroup.split(';').filter(function (v) { return v !== '' });
      this.setAppMenuItems();

      this.data.sregdata.setting = this.data.config.regmenu;
      this.data.sregdata.link = ((this.data.sregdata.setting & 2) === 2);
      this.data.sregdata.ensue = ((this.data.sregdata.setting & 4) === 4);
      this.data.sregdata.print = ((this.data.sregdata.setting & 8) === 8);
      this.data.sregdata.cost = (this.data.sregdata.setting - (this.data.sregdata.setting % 1000000));

      this.data.jappdata.setting = this.data.config.jappmenu;
      this.data.jappdata.link = ((this.data.jappdata.setting & 2) === 2);
      this.data.jappdata.ensue = ((this.data.jappdata.setting & 4) === 4);
      this.data.jappdata.print = ((this.data.jappdata.setting & 8) === 8);
    } catch(ex) {
      //console.log((ex as Error).message);     
    }
  }

  setAppMenuItems() {
    if ((this.data.config.menu & 4096) === 4096) {
      this.data.appItems.push("آلبوم");
    }
    if ((this.data.config.repcardmenu & 1) === 1) {
      this.data.appItems.push("پيامها");
    }
    if ((this.data.config.repcardmenu & 2) === 2) {
      this.data.appItems.push("گزارش ماهانه");
    }
    if ((this.data.config.repcardmenu & 4) === 4) {
      this.data.appItems.push("گزارش دوره ای");
    }
    if ((this.data.config.repcardmenu & 8) === 8) {
      this.data.appItems.push("گزارش توصيفی ماهانه");
    }
    if ((this.data.config.repcardmenu & 16) === 16) {
      this.data.appItems.push("گزارش توصيفی دوره ای");
    }
    if ((this.data.config.repcardmenu & 32) === 32) {
      this.data.appItems.push("گزارش انضباطی");
    }
    if ((this.data.config.repcardmenu & 128) === 128) {
      this.data.appItems.push("آزمون چندگزينه ای");
    }
    if ((this.data.config.repcardmenu & 32768) === 32768) {
      this.data.appItems.push("آزمون تشريحی");
    }
    if ((this.data.config.repcardmenu & 2048) === 2048) {
      this.data.appItems.push("گزارش تکاليف");
    }
    if ((this.data.config.repcardmenu & 16384) === 16384) {
      this.data.appItems.push("نظرسنجی");
    }
  }

  setSlides(bootstrapData: any, type: string): any {
    try {
      let slides: Array<any> = [];
      if (type == "islides") {
        slides = bootstrapData.config.islides;
      } else if (type == "dimages") {
        slides = bootstrapData.config.dimages;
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
      //console.log((ex as Error).message);
      return [];
    }
  }

  private setElementDimensions(element: any, fullscreen: boolean, height: string = "100%") {
      if (fullscreen && element) {
        element.style.width = "100%";
        element.style.height = height;
        element.style.margin = "0";
        element.style.padding = "0";
      } else if (element) {
        element.style.removeProperty("width");
        element.style.removeProperty("height");
        element.style.removeProperty("margin");
        element.style.removeProperty("padding");
      }
  }

  getStgPath(file: string, folder: string, groupId: string) {
    let ufolder = this.utilService.getUploadPath(this.data.config.tp);
    if (groupId) {
      return this.STG_PATH + "/" + this.data.config.id.toString() + "/" + ufolder + "/groups/" + groupId + "/t/" + folder + "/" + file;
    } else {
      return this.STG_PATH + "/" + this.data.config.id.toString() + "/" + ufolder + "/t/" + (folder ? (folder + "/") : "") + file;
    }
  }


}
