import { DeviceType } from './../models/enums/DeviceType';
import { UtilService } from './util.service';
import { PageVisibleColumns } from './../models/common/page-visible-columns.model';
import { CacheService } from './cache.service';
import { Injectable } from '@angular/core';
import { BootstrapData } from '../models/bootstrap/bootstrap-data.model';
import { BehaviorSubject, Observable } from 'rxjs';
import { ItemServiceService } from './item-service.service';
import { ExternalItemServiceService } from './external-item-service.service';
import { TinfoServiceService } from './tinfo-service.service';
import { SessionData } from '../models/session-data.model';

@Injectable({
  providedIn: 'root'
})
export class SessionService {
  //private pageVisibleColumns = new BehaviorSubject<{value: PageVisibleColumns}>({value: new PageVisibleColumns()});
  data: SessionData = new SessionData();

  constructor(private cacheService: CacheService, 
    private utilService: UtilService, 
    private itemServiceService: ItemServiceService,
    private externalItemServiceService: ExternalItemServiceService,
    private tinfoServiceService: TinfoServiceService) { }

  //getPageVisibleColumns(): Observable<{value: PageVisibleColumns}> {
  getPageVisibleColumns() {
        return this.data.pageVisibleColumns;
  }

  setPageVisibleColumns(first: boolean, left: boolean, center: boolean, right: boolean, last: boolean) {
    //this.pageVisibleColumns.next({value: val});
    this.data.pageVisibleColumns.firstRow = first;
    this.data.pageVisibleColumns.left = left;
    this.data.pageVisibleColumns.center = center;
    this.data.pageVisibleColumns.right = right;
    this.data.pageVisibleColumns.lastRow = last;
  }

  loadData(bootstrapData: BootstrapData, deviceType: DeviceType) {
    let tinfo: any = JSON.parse(bootstrapData.tinfo);
    this.setConfig(bootstrapData);
    this.setExternalData(tinfo);
    this.utilService.copySelectedElements(bootstrapData, this.data, 
      ["sideitems", "dimages", "islides", "hslides", "theme", "title", "ftitle", "mapLinks"]);
    this.data.menus = bootstrapData.menus;
    this.data.advs = this.tinfoServiceService.getAdvs(tinfo, this.data.config.tprefix);
    this.data.counter = this.tinfoServiceService.getCounter(tinfo);
    this.data.bdates = this.tinfoServiceService.getBirthdates(tinfo);
    this.data.friends = this.tinfoServiceService.getFriends(tinfo);
    this.data.libGroups = this.tinfoServiceService.getLibGroups(tinfo);
    this.data.calendarItems = this.tinfoServiceService.getCalendarItems(tinfo);
    this.data.contactInfo = this.tinfoServiceService.getContact(tinfo);
    this.data.socialLinks = this.tinfoServiceService.getSocialLinks(tinfo);
    this.data.fpnews = this.tinfoServiceService.getFirstPageNews(tinfo);
    this.data.fppics = this.tinfoServiceService.getFirstPagePics(tinfo);
    this.data.fpalbums = this.tinfoServiceService.getFirstPageAlbums(tinfo);
    this.data.sregdata.context = this.tinfoServiceService.getPageData(tinfo, "reg");
    this.data.jappdata.context = this.tinfoServiceService.getPageData(tinfo, "japp");
    this.data.sregdata = bootstrapData.sregdata;
    this.data.jappdata = bootstrapData.jappdata;
    this.setItems(tinfo, bootstrapData, deviceType);

    /**this.cacheService.setBoostrapData(this.data);**/
    this.data.loaded = true;
  }

  private setExternalData(tinfo: any) {
    this.data.occasions = this.externalItemServiceService.getOccasions(tinfo.externaldata.occasion, this.data.config.gender, this.data.config.complextype, this.data.config.tprefix);
    this.data.quranNews = this.externalItemServiceService.getNews(tinfo.externaldata.qurannews);
    this.data.artNews = this.externalItemServiceService.getNews(tinfo.externaldata.artnnews);
    this.data.healthNews = this.externalItemServiceService.getNews(tinfo.externaldata.healthnews);
    this.data.sportNews = this.externalItemServiceService.getNews(tinfo.externaldata.sportnews);
    this.data.itNews = this.externalItemServiceService.getNews(tinfo.externaldata.itnews);
    this.data.tebyaanKidNews = this.externalItemServiceService.getNews(tinfo.externaldata.tebyankidnews);
    this.data.foodNews = this.externalItemServiceService.getNews(tinfo.externaldata.foodnews);
    this.data.sanjeshNews = this.externalItemServiceService.getNews(tinfo.externaldata.sanjeshnews);
    this.data.eduNews = this.externalItemServiceService.getNews(tinfo.externaldata.edunews);
    this.data.sresearchNews = this.externalItemServiceService.getNews(tinfo.externaldata.studentresearchnews);
    this.data.teams = this.externalItemServiceService.getLigbartarData(tinfo.externaldata.ligbartar);
    this.data.molaviPoem = this.externalItemServiceService.getPoem(tinfo.externaldata.molavipoems, "molavi");
    this.data.sadiPoem = this.externalItemServiceService.getPoem(tinfo.externaldata.sadipoems, "sadi");
    this.data.hafezPoem = this.externalItemServiceService.getPoem(tinfo.externaldata.hafezpoems, "hafez");
    this.data.ayeh = this.externalItemServiceService.getAyeh(tinfo.externaldata.ayeh);
    this.data.hadis = this.externalItemServiceService.getHadis(tinfo.pagedata.hadis);
    this.data.verbose = this.externalItemServiceService.getVerbose(tinfo.pagedata.verbose);
    this.data.joke = this.externalItemServiceService.getJoke(tinfo.pagedata.joke);
    this.data.quotation = this.externalItemServiceService.getQuotation(tinfo.pagedata.successquote);
    this.data.successQuotation = this.externalItemServiceService.getSuccessQuotation(tinfo.pagedata.successquote);
    this.data.mashahir = this.externalItemServiceService.getMashahir(tinfo.pagedata.mashahir);
    this.data.pray = this.externalItemServiceService.getPray(tinfo.pagedata.praydata);
    this.data.weather = this.externalItemServiceService.getWeather(tinfo.pagedata.weatherdata);
  }
  
  setItems(tinfo: any, bootstrapData: BootstrapData, deviceType: DeviceType) {
    if (deviceType == DeviceType.MOBILE) {
      this.data.ritems = bootstrapData.litems.concat(bootstrapData.ritems);
    } else {
      this.data.litems = bootstrapData.litems;
      this.data.ritems = bootstrapData.ritems;
    }

    for (let i = 0; i < this.data.litems.length; i++) {
      this.itemServiceService.processSideItem(this.data.litems[i], this);
    }
    for (let i = 0; i < this.data.ritems.length; i++) {
      this.itemServiceService.processSideItem(this.data.ritems[i], this);
    }

    let pstructures = tinfo.pagedata.pagestructure;
    for (let i = 0; i < pstructures.length; i++) {
      let pstructure = pstructures[i];
      if (pstructure.label === "بالای صفحه") {
        this.data.toporder = pstructure.items;
      }
      else if (pstructure.label === "رديف اول") {
        this.data.firstroworder = pstructure.items;
      }
      else if (pstructure.label === "رديف آخر") {
        this.data.lastroworder = pstructure.items;
      }
      else if (pstructure.label === "انتهای صفحه") {
        this.data.bottomorder = pstructure.items;
      }
      else if (pstructure.label === "ستون وسط") {
        this.data.pageorder = pstructure.items;
      }
    }

    this.data.managernotes = this.utilService.nextlinetoBR(bootstrapData.managernotes);
    let dailynotes = bootstrapData.dailynotes.trim().split('\n');
    for (let i = 0; i < dailynotes.length; i++) {
        var tmpdnote = dailynotes[i].trim();
        if (tmpdnote !== "") {
            this.data.dailynotes.push(tmpdnote);
        }
    }
}
  
  setConfig(bootstrapData: BootstrapData) {
    this.utilService.copyElements(bootstrapData, this.data.config);
    this.data.config.schoolurl = "";
    this.data.config.complextype = "";
    this.data.config.courses = [];
    this.data.config.semesters = [];
  }
}
