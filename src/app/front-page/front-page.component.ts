import { SessionService } from '../services/session.service';
import { ConstantService } from '../services/constant.service';
import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { ToolIconComponent } from "../templates/tool-icon/tool-icon.component";
import { ToolIcon } from '../models/tool-icon.model';
import { AyehBoxComponent } from "../templates/ayeh-box/ayeh-box.component";
import { HadisBoxComponent } from "../templates/hadis-box/hadis-box.component";
import { MashahirBoxComponent } from "../templates/mashahir-box/mashahir-box.component";
import { QuotationBoxComponent } from "../templates/quotation-box/quotation-box.component";
import { VerboseBoxComponent } from "../templates/verbose-box/verbose-box.component";
import { JokeBoxComponent } from "../templates/joke-box/joke-box.component";
import { BirthDatesComponent } from "../templates/birth-dates/birth-dates.component";
import { GroupsBoxComponent } from "../templates/groups-box/groups-box.component";
import { LigBartarComponent } from "../templates/lig-bartar/lig-bartar.component";
import { ComponentLinkComponent } from "../templates/component-link/component-link.component";
import { FrontPageNewsComponent } from "../templates/front-page-news/front-page-news.component";
import { ExternalNewsComponent } from "../templates/external-news/external-news.component";
import { FacilitySlidesComponent } from "../templates/facility-slides/facility-slides.component";
import { OccasionItemsComponent } from "../templates/occasion-items/occasion-items.component";
import { DeviceService } from '../services/device.service';
import { SessionData } from '../models/common/session-data.model';
import { HtmBoxComponent } from "../templates/htm-box/htm-box.component";
import { SlideItem } from '../models/bootstrap/slide-item.model';
import { PicSliderBoxComponent } from "../templates/pic-slider-box/pic-slider-box.component";
import { SchoolCounterComponent } from "../templates/school-counter/school-counter.component";
import { ApplicationDownloadComponent } from "./application-download/application-download.component";
import { TypingBoxComponent } from "../templates/typing-box/typing-box.component";
import { SecurityService } from '../services/security.service';
import { ChannelsBoxComponent } from "../templates/channels-box/channels-box.component";
import { VoteBoxComponent } from "../templates/vote-box/vote-box.component";

@Component({
    selector: 'app-first-page-items',
    templateUrl: './front-page.component.html',
    styleUrl: './front-page.component.css',
    imports: [
      CommonModule, 
      ToolIconComponent, 
      AyehBoxComponent, 
      HadisBoxComponent, 
      MashahirBoxComponent, 
      QuotationBoxComponent, 
      VerboseBoxComponent, 
      JokeBoxComponent, 
      BirthDatesComponent, 
      GroupsBoxComponent, 
      LigBartarComponent, 
      ComponentLinkComponent, 
      FrontPageNewsComponent, 
      ExternalNewsComponent, 
      FacilitySlidesComponent, 
      OccasionItemsComponent, 
      HtmBoxComponent, 
      PicSliderBoxComponent, 
      SchoolCounterComponent, 
      ApplicationDownloadComponent, 
      TypingBoxComponent, 
      ChannelsBoxComponent, 
      VoteBoxComponent
    ]
})

export class FrontPageComponent implements OnInit, AfterViewInit {

  screenMode: string = "";
  fullPageTheme: boolean = false;
  besmArabi: ToolIcon = this.constantService.icons.besmArabi;
  besmFarsi: ToolIcon = this.constantService.icons.besmFarsi;
  salavat: ToolIcon = this.constantService.icons.salavat;
  ayehIcon: ToolIcon = this.constantService.icons.ayehIcon;
  hadisIcon: ToolIcon = this.constantService.icons.hadisIcon;
  jokeIcon: ToolIcon = this.constantService.icons.jokeIcon;
  verboseIcon: ToolIcon = this.constantService.icons.VerboseIcon;
  mashahirIcon: ToolIcon = this.constantService.icons.mashahirIcon;
  baloonIcon: ToolIcon = this.constantService.icons.baloonIcon;
  quranNewsIcon: ToolIcon = this.constantService.icons.quranNewsIcon;
  eduNewsIcon: ToolIcon = this.constantService.icons.eduNewsIcon;
  itNewsIcon: ToolIcon = this.constantService.icons.itNewsIcon;
  sportNewsIcon: ToolIcon = this.constantService.icons.sportNewsIcon;
  foodNewsIcon: ToolIcon = this.constantService.icons.foodNewsIcon;
  artNewsIcon: ToolIcon = this.constantService.icons.artNewsIcon;
  sanjeshNewsIcon: ToolIcon = this.constantService.icons.sanjeshNewsIcon;
  sresearchNewsIcon: ToolIcon = this.constantService.icons.sresearchNewsIcon;
  kidNewsIcon: ToolIcon = this.constantService.icons.kidNewsIcon;
  healthNewsIcon: ToolIcon = this.constantService.icons.healthNewsIcon;

  data: SessionData = new SessionData();
  fpslides: Array<SlideItem> = [];
  arbitraryContext1: string = "";

  constructor(private deviceService: DeviceService,
    private constantService: ConstantService,
    private securityService: SecurityService,
    private sessionService: SessionService) { }

  ngOnInit() {
    this.screenMode = this.deviceService.screenMode;
    this.data = this.sessionService.data;
    this.arbitraryContext1 = this.securityService.decode_b64(this.data.config.arbitrarytables[1]);
  }

  ngAfterViewInit() {
    this.sessionService.setPageVisibleColumns(true,  true, true, true, true, true, true, true, true, true);
  }
}
