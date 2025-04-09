import { ConstantService } from './../../services/constant.service';
import { Component } from '@angular/core';
import { IconsModule } from '../../templates/icons/icons.module';
import { SessionService } from '../../services/session.service';
import { SessionData } from '../../models/common/session-data.model';
import { LigBartarComponent } from "../../templates/lig-bartar/lig-bartar.component";
import { ToolIconComponent } from "../../templates/tool-icon/tool-icon.component";
import { AyehBoxComponent } from "../../templates/ayeh-box/ayeh-box.component";
import { HadisBoxComponent } from "../../templates/hadis-box/hadis-box.component";
import { VerboseBoxComponent } from "../../templates/verbose-box/verbose-box.component";
import { JokeBoxComponent } from "../../templates/joke-box/joke-box.component";
import { ToolIcon } from '../../models/tool-icon.model';
import { CommonModule } from '@angular/common';
import { PrayBoxComponent } from "../../templates/pray-box/pray-box.component";
import { QuotationBoxComponent } from "../../templates/quotation-box/quotation-box.component";
import { WeatherBoxComponent } from "../../templates/weather-box/weather-box.component";
import { TypingBoxComponent } from "../../templates/typing-box/typing-box.component";

@Component({
  selector: 'app-app-today-page',
  imports: [CommonModule, IconsModule, LigBartarComponent, ToolIconComponent, AyehBoxComponent, HadisBoxComponent, VerboseBoxComponent, JokeBoxComponent, PrayBoxComponent, QuotationBoxComponent, WeatherBoxComponent, TypingBoxComponent],
  templateUrl: './app-today-page.component.html',
  styleUrl: './app-today-page.component.less'
})
export class AppTodayPageComponent {
  today: boolean = false;
  showToday: boolean = true;
  quran: boolean = false;
  showQuran: boolean = false;
  hadith: boolean = false;
  showHadith: boolean = false;
  verbose: boolean = false;
  showVerbose: boolean = false;
  joke: boolean = false;
  showJoke: boolean = false;
  successQuotation: boolean = false;
  showSuccessQuotation: boolean = false;
  football: boolean = false;
  showFootball: boolean = false;
  showPray: boolean = false;
  showWeather: boolean = false;
  showManagerNote: boolean = false;
  data!: SessionData;
  ayehIcon: ToolIcon = this.constantService.icons.ayehIcon;
  hadisIcon: ToolIcon = this.constantService.icons.hadisIcon;
  jokeIcon: ToolIcon = this.constantService.icons.jokeIcon;

  constructor(private constantService: ConstantService,
    private sessionService: SessionService) { }

  ngOnInit() {
    this.data = this.sessionService.data;
    this.showQuran = (this.data.appItems.indexOf("آيه روز") >= 0);
    this.showHadith = (this.data.appItems.indexOf("حديث روز") >= 0);
    this.showVerbose = (this.data.appItems.indexOf("ضرب المثل روز") >= 0);
    this.showJoke = (this.data.appItems.indexOf("لطيفه روز") >= 0);
    this.showFootball = (this.data.appItems.indexOf("جدول ليگ برتر") >= 0);
    this.showPray = (this.data.appItems.indexOf("نمايش اوقات شرعي") >= 0);
    this.showWeather = (this.data.appItems.indexOf("وضعيت آب و هوا") >= 0);
    this.showManagerNote = (this.data.appItems.indexOf("سخن مدير") >= 0);
    this.showSuccessQuotation = (this.data.appItems.indexOf("جمله موفقيت") >= 0);
    this.setVisible(true, false, false, false, false, false, false);
  }

  setVisible(b1: boolean, b2: boolean, b3: boolean, b4: boolean, b5: boolean, b6: boolean, b7: boolean) {
    this.today = b1;
    this.quran = b2;
    this.hadith = b3;
    this.verbose = b4;
    this.joke = b5;
    this.successQuotation = b6;
    this.football = b7;
  }

  footballClick() {
    this.setVisible(false, false, false, false, false, false, true);
  }

  jokeClick() {
    this.setVisible(false, false, false, false, true, false, false);
  }

  verboseClick() {
    this.setVisible(false, false, false, true, false, false, false);
  }

  hadithClick() {
    this.setVisible(false, false, true, false, false, false, false);
  }

  quranClick() {
    this.setVisible(false, true, false, false, false, false, false);
  }

  todayClick() {
    this.setVisible(true, false, false, false, false, false, false);
  }

  successQuotationClick() {
    this.setVisible(false, false, false, false, false, true, false);
  }
    
}
