import { SessionService } from '../services/session.service';
import { ConstantService } from '../services/constant.service';
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { ToolIconComponent } from "../shared/tool-icon/tool-icon.component";
import { ToolIcon } from '../models/tool-icon.model';
import { AyehBoxComponent } from "../shared/ayeh-box/ayeh-box.component";
import { HadisBoxComponent } from "../shared/hadis-box/hadis-box.component";
import { MashahirBoxComponent } from "./mashahir-box/mashahir-box.component";
import { QuotationBoxComponent } from "../shared/quotation-box/quotation-box.component";
import { VerboseBoxComponent } from "../shared/verbose-box/verbose-box.component";
import { JokeBoxComponent } from "../shared/joke-box/joke-box.component";
import { BirthDatesComponent } from "./birth-dates/birth-dates.component";
import { GroupsBoxComponent } from "../shared/groups-box/groups-box.component";
import { LigBartarComponent } from "../shared/lig-bartar/lig-bartar.component";
import { ComponentLinkComponent } from "./component-link/component-link.component";
import { ExternalNewsComponent } from "../shared/external-news/external-news.component";
import { FacilitySlidesComponent } from "../shared/facility-slides/facility-slides.component";
import { OccasionItemsComponent } from "../shared/occasion-items/occasion-items.component";
import { DeviceService } from '../services/device.service';
import { SessionData } from '../models/common/session-data.model';
import { HtmBoxComponent } from "../shared/htm-box/htm-box.component";
import { SlideItem } from '../models/bootstrap/slide-item.model';
import { PicSliderBoxComponent } from "../shared/pic-slider-box/pic-slider-box.component";
import { SchoolCounterComponent } from "../shared/school-counter/school-counter.component";
import { ApplicationDownloadComponent } from "./application-download/application-download.component";
import { TypingBoxComponent } from "./typing-box/typing-box.component";
import { ChannelsBoxComponent } from "../shared/channels-box/channels-box.component";
import { VoteBoxComponent } from "./vote-box/vote-box.component";
import { AdvBoxComponent } from "./adv-box/adv-box.component";
import { NewsGridComponent } from "../shared/news-grid/news-grid.component";

@Component({
    selector: 'first-page-items',
    templateUrl: './front-page.component.html',
    styleUrl: './front-page.component.css',
    imports: [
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
    ExternalNewsComponent,
    FacilitySlidesComponent,
    OccasionItemsComponent,
    HtmBoxComponent,
    PicSliderBoxComponent,
    SchoolCounterComponent,
    ApplicationDownloadComponent,
    TypingBoxComponent,
    ChannelsBoxComponent,
    VoteBoxComponent,
    AdvBoxComponent,
    NewsGridComponent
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
  verboseIcon: ToolIcon = this.constantService.icons.verboseIcon;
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

  constructor(private deviceService: DeviceService,
    private constantService: ConstantService,
    private sessionService: SessionService) { }

  ngOnInit() {
    this.screenMode = this.deviceService.screenMode;
    this.data = this.sessionService.data;
  }

  ngAfterViewInit() {
    this.sessionService.setPageVisibleColumns(true, true, true, true, true, true, true);
  }
}
