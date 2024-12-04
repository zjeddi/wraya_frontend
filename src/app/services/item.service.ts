import { SecurityService } from './security.service';
import { DeviceService } from './device.service';
import { Injectable } from '@angular/core';
import { SessionService } from './session.service';
import { SideItem } from '../models/bootstrap/side-item.model';
import { DeviceType } from '../models/enums/DeviceType';

@Injectable({
  providedIn: 'root'
})
export class ItemService {

  constructor(private deviceService: DeviceService,
    private securityService: SecurityService) { }

  processSideItem(sitem: SideItem, sessionService: SessionService) {
    try {
        if (sitem.img) {
            sitem.class = "item schContainer " + sitem.type;
        } else {
            sitem.class = "item schContainer aschContainer " + sitem.type;
        }

        let itype = sitem.type;
        if (itype === "VOTE") {
            sitem.vote = sessionService.data.vote;
            sitem.visible = (sitem.vote.title !== "");
        }
        else if (itype === "GROUPS") {
            sitem.groups = [];
            sitem.groups = sessionService.data.groups;
            sitem.visible = (sitem.groups.length > 0);
        }
        else if (itype === "CGROUPS") {
            sitem.cgroups = [];
            sitem.cgroups = sessionService.data.cgroups;
            sitem.visible = (sitem.cgroups.length > 0);
        }
        else if (itype === "RGROUPS") {
            sitem.rgroups = [];
            sitem.rgroups = sessionService.data.rgroups;
            sitem.visible = (sitem.rgroups.length > 0);
        }
        else if (itype === "FRIENDS") {
            sitem.friends = sessionService.data.friends;
            sitem.visible = (sitem.friends.length > 0);
        }
        else if (itype === "ADVS") {
            sitem.advs = sessionService.data.advs;
            sitem.visible = (sitem.advs.length > 0 && this.deviceService.deviceType !== DeviceType.MOBILE);
        }
        else if (itype === "TIMEDATE") {
            sitem.visible = true;
            sitem.title = sessionService.data.date.today.detailedFormat;
            sitem.dateItems = sessionService.data.calendarItems;
        }
        else if (itype === "PRAY") {
            sitem.pray = sessionService.data.pray;
            sitem.visible = (sitem.pray.azanmaghreb !== "");
        }
        else if (itype === "HADIS") {
            sitem.hadis = sessionService.data.hadis;
            sitem.visible = (sitem.hadis.hadis !== "");
        }
        else if (itype === "MASHAHIR") {
            sitem.mashahir = sessionService.data.mashahir;
            sitem.visible = (sitem.mashahir.title !== "");
        }
        else if (itype === "QUOTATION") {
            sitem.quotation = sessionService.data.quotation;
            sitem.visible = (sitem.quotation.sokhan !== "");
        }
        else if (itype === "VERBOSE") {
            sitem.verbose = sessionService.data.verbose;
            sitem.visible = (sitem.verbose.verbose !== "");
        }
        else if (itype === "JOKE") {
            sitem.joke = sessionService.data.joke;
            sitem.visible = (sitem.joke.joke !== "");
        }
        else if (itype === "SUCCESSQUOTE") {
            sitem.successQuotation = sessionService.data.successQuotation;
            sitem.visible = (sitem.successQuotation.sokhan !== "");
        }
        else if (itype === "QURANNEWS") {
            sitem.quranNews = sessionService.data.quranNews;
            sitem.visible = (sitem.quranNews.length > 0);
        }
        else if (itype === "EDUNEWS") {
            sitem.eduNews = sessionService.data.eduNews;
            sitem.visible = (sitem.eduNews.length > 0);
        }
        else if (itype === "SANJESHNEWS") {
            sitem.sanjeshNews = sessionService.data.sanjeshNews;
            sitem.visible = (sitem.sanjeshNews.length > 0);
        }
        else if (itype === "STUDENTRESEARCHNEWS") {
            sitem.sresearchNews = sessionService.data.sresearchNews;
            sitem.visible = (sitem.sresearchNews.length > 0);
        }
        else if (itype === "SPORTNEWS") {
            sitem.sportNews = sessionService.data.sportNews;
            sitem.visible = (sitem.sportNews.length > 0);
        }
        else if (itype === "TEBYANKIDNEWS") {
            sitem.tebyaanKidNews = sessionService.data.tebyaanKidNews;
            sitem.visible = (sitem.tebyaanKidNews.length > 0);
        }
        else if (itype === "FOODNEWS") {
            sitem.foodNews = sessionService.data.foodNews;
            sitem.visible = (sitem.foodNews.length > 0);
        }
        else if (itype === "ITNEWS") {
            sitem.itNews = sessionService.data.itNews;
            sitem.visible = (sitem.itNews.length > 0);
        }
        else if (itype === "ARTNEWS") {
            sitem.artNews = sessionService.data.artNews;
            sitem.visible = (sitem.artNews.length > 0);
        }
        else if (itype === "HEALTHNEWS") {
            sitem.healthNews = sessionService.data.healthNews;
            sitem.visible = (sitem.healthNews.length > 0);
        }
        else if (itype === "LIGBARTAR") {
            sitem.teams = sessionService.data.teams;
            sitem.visible = (sitem.teams.length > 0);
        }
        else if (itype === "MOLAVIPOEM") {
            sitem.molaviPoem = sessionService.data.molaviPoem;
            sitem.visible = (sitem.molaviPoem.poet !== "");
        }
        else if (itype === "SADIPOEM") {
            sitem.sadiPoem = sessionService.data.sadiPoem;
            sitem.visible = (sitem.sadiPoem.poet !== "");
        }
        else if (itype === "HAFEZPOEM") {
            sitem.hafezPoem = sessionService.data.hafezPoem;
            sitem.visible = (sitem.hafezPoem.poet !== "");
        }
        else if (itype === "BDATE") {
            sitem.bdates = sessionService.data.bdates;
            sitem.visible = (sitem.bdates.length > 0);
        }
        else if (itype === "YEARPOEM") {
            sitem.visible = (this.deviceService.deviceType != DeviceType.MOBILE);
        }
        else if (itype === "DOAFARAJ") {
            sitem.visible = true;
        }
        else if (itype === "CONTACTLINK") {
            sitem.visible = true;
        }
        else if (itype === "REGLINK") {
            sitem.visible = true;
        }
        else if (itype === "ALBUMLINK") {
            sitem.visible = true;
        }
        else if (itype === "SUCCESSLINK") {
            sitem.visible = true;
        }
        else if (itype === "FALHAFEZ") {
            sitem.visible = (this.deviceService.deviceType != DeviceType.MOBILE);
        }
        else if (itype === "WEATHER") {
            sitem.weather = sessionService.data.weather;
            sitem.visible = (sitem.weather.temp !== 0);
        }
        else if (itype === "COUNTER") {
            sitem.visible = (this.deviceService.deviceType !== DeviceType.MOBILE);
            sitem.counter = sessionService.data.counter;
        }
        else {
            sitem.content = this.securityService.decode_b64(sitem.content);
            sitem.visible = (sitem.content.length > 10);
        }
    } catch(ex) {
        console.log((ex as Error).message);  
    }
  }
}
