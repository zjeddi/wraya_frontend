import { ComplexType } from '../models/enums/ComplexType';
import { Ayeh } from '../models/ayeh.model';
import { Occasion } from '../models/bootstrap/occasion.model';
import { HadisItem } from '../models/hadis-item.model';
import { JokeItem } from '../models/joke-item.model';
import { MashahirItem } from '../models/mashahir-item.model';
import { ExternalNewsItem } from '../models/news/external-news-item.model';
import { PrayInfo } from '../models/pray-info.model';
import { QuotationItem } from '../models/quotation-item.model';
import { VerboseItem } from '../models/verbose-item.model';
import { SecurityService } from './security.service';
import { Injectable } from '@angular/core';
import { Weather } from '../models/weather.model';
import { PoemItem } from '../models/poem-item.model';

@Injectable({
  providedIn: 'root'
})
export class ExternalItemServiceService {

  constructor(private securityService: SecurityService) { }

  getNews(itemnews: any): ExternalNewsItem[]  {
    let ret : ExternalNewsItem[] = [];
    if (itemnews !== undefined) {
        for (var i = 0; i < itemnews.length; i++) {
          let item = new ExternalNewsItem();
          item.title = this.securityService.decode_b64(itemnews[i].title);
          item.link = this.securityService.decode_b64(itemnews[i].link);
          ret.push(item);
        }
    }
    return ret;
  }

  getOccasions(occasion: any, gender: string, complexType: string, tprefix: string) {
    let ret: Array<Occasion> = [];
    if (occasion != undefined) {
      let occasions = occasion.items;
      if (occasions !== null) {
          for (var i = 0; i < occasions.length; i++) {
              let occassion = occasions[i];

              let addOccasion = false;
              let ogender = occassion.setting[0];
              if (ogender === "-" || ogender === gender) {
                  let ops = (occassion.setting[1] == "1");
                  let os = (occassion.setting[2] == "1");
                  let og = (occassion.setting[3] == "1");
                  let oh = (occassion.setting[4] == "1");
                  let oedu = (occassion.setting[5] == "1");
                  let opersonal = (occassion.setting[6] == "1");
                  let ounv = (occassion.setting[7] == "1");

                  if (complexType === ComplexType.UNIVERSITY && ounv) {
                      addOccasion = true;
                  }
                  else if (complexType === ComplexType.PERSONAL && opersonal) {
                      addOccasion = true;
                  }
                  else if (complexType === ComplexType.INSTITUTION && oedu) {
                      addOccasion = true;
                  }
                  else if ((tprefix.indexOf("PS") === 0) && ops) {
                      addOccasion = true;
                  }
                  else if ((tprefix.indexOf("S") === 0) && os) {
                      addOccasion = true;
                  }
                  else if ((tprefix.indexOf("G") === 0) && og) {
                      addOccasion = true;
                  }
                  else if ((tprefix.indexOf("H") === 0) && oh) {
                      addOccasion = true;
                  }

                  if (addOccasion) {
                      ret.push(occassion);
                  }
              }
          }
      }
    }
    return ret;
  };

  getLigbartarData(ligbartar: any) {
    let teams = [];
    if (ligbartar !== undefined) {
        for (let i = 0; i < ligbartar.length; i++) {
          let team = Object.assign({}, ligbartar[i]);
          team.name = this.securityService.decode_b64(teams[i].name);
          teams.push(team);
        }
    }

    return teams;
  }

  getPoem(poems: any, poet: string) {
    if (poems) {
        let n = poems.length;
        let rand = Math.floor(Math.random() * n) % n;
        let poem = poems[rand];
        poem.poet = poet;
        poem.m1 = this.securityService.decode_b64(poem.m1);
        poem.m2 = this.securityService.decode_b64(poem.m2);
        poem.link = this.securityService.decode_b64(poem.link);

        return poem;
    } else {
      return new PoemItem();
    }
  }

  getAyeh(ayeh: any) {
    let ret = new Ayeh();
    if (ayeh) {
        ret.arabi = this.securityService.decode_b64(ayeh.arabi);
        ret.farsi = this.securityService.decode_b64(ayeh.farsi);
        ret.tafsir = this.securityService.decode_b64(ayeh.tafsir);
        ret.sooreh = ayeh.sooreh;
        ret.ayeh = ayeh.ayeh;
    }

    return ret;
  }

  getHadis(hadis: any) {
    let ret = new HadisItem();
    if (hadis !== undefined) {
        ret.ravi = this.securityService.decode_b64(hadis.ravi);
        ret.hadis = this.securityService.decode_b64(hadis.hadis);
        ret.manba = this.securityService.decode_b64(hadis.manba);
    }

    return ret;
  }

  getQuotation(quotation: any) {
    let ret = new QuotationItem();
    if (quotation !== undefined) {
      ret.ravi = this.securityService.decode_b64(quotation.ravi);
      ret.sokhan = this.securityService.decode_b64(quotation.sokhan);
    }
    return ret;
  }

  getSuccessQuotation(squotation: any) {
    let ret = new QuotationItem();
    if (squotation !== undefined) {
      ret.ravi = this.securityService.decode_b64(squotation.owner);
      ret.sokhan = this.securityService.decode_b64(squotation.quote);
    }
    return ret;
  }

  getMashahir(mashahir: any) {
    let ret = new MashahirItem();
    if (mashahir !== undefined) {
      ret.link = mashahir.link;
      ret.img = mashahir.img;
      ret.title = this.securityService.decode_b64(mashahir.title);
      ret.abstract = this.securityService.decode_b64(mashahir.abstract);
    }
    return ret;
  }

  getWeather(weather: any): Weather {
    let ret = new Weather();
    if (weather !== undefined) {
      ret.icon = weather.weather[0].icon;
      ret.humidity = weather.main.humidity;
      ret.maxTemp = weather.main.temp_max;
      ret.minTemp = weather.main.temp_min;
    }
    return ret;
  }

  getPray(pray: any): PrayInfo {
    let ret = new PrayInfo();
    if (pray !== undefined) {
      ret.azanmaghreb = pray.azanmaghreb;
      ret.azansobh = pray.azansobh;
      ret.tolou = pray.tolou;
      ret.azanzohr = pray.azanzohr;
      ret.nimeshab = pray.nimeshab;
      ret.ghoroob = pray.ghoroob;
    }

    return ret;
  }

  getVerbose(verbose: any): VerboseItem {
    let ret = new VerboseItem();
    if (verbose !== undefined) {
        ret.verbose = this.securityService.decode_b64(verbose.verbose);
        ret.meaning = this.securityService.decode_b64(verbose.meaning);
    }
    return ret;
  }

  getJoke(joke: any): JokeItem {
    let ret = new JokeItem();
    if (joke !== undefined) {
        ret.joke = this.securityService.decode_b64(joke.joke);
    }
    return ret;
  }
}
