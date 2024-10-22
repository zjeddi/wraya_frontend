import { SessionService } from './../services/session.service';
import { ConstantService } from './../services/constant.service';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ToolIconComponent } from "../tool-icon/tool-icon.component";
import { ToolIcon } from '../models/tool-icon.model';
import { AyehBoxComponent } from "../ayeh-box/ayeh-box.component";
import { HadisBoxComponent } from "../hadis-box/hadis-box.component";
import { MashahirBoxComponent } from "../mashahir-box/mashahir-box.component";
import { QuotationBoxComponent } from "../quotation-box/quotation-box.component";
import { VerboseBoxComponent } from "../verbose-box/verbose-box.component";
import { JokeBoxComponent } from "../joke-box/joke-box.component";
import { BirthDatesComponent } from "../birth-dates/birth-dates.component";
import { GroupsBoxComponent } from "../groups-box/groups-box.component";
import { LigBartarComponent } from "../lig-bartar/lig-bartar.component";
import { ComponentLinkComponent } from "../component-link/component-link.component";
import { FirstPageNewsComponent } from "../first-page-news/first-page-news.component";
import { ExternalNewsComponent } from "../external-news/external-news.component";
import { FacilitySlidesComponent } from "../facility-slides/facility-slides.component";
import { GroupsNewsComponent } from "../groups-news/groups-news.component";
import { OccasionItemsComponent } from "../occasion-items/occasion-items.component";
import { DeviceService } from '../services/device.service';
import { SessionData } from '../models/session-data.model';
import { PageVisibleColumns } from '../models/common/page-visible-columns.model';

@Component({
    selector: 'app-first-page-items',
    standalone: true,
    templateUrl: './first-page-items.component.html',
    styles: ``,
    imports: [CommonModule, ToolIconComponent, AyehBoxComponent, HadisBoxComponent, MashahirBoxComponent, QuotationBoxComponent, VerboseBoxComponent, JokeBoxComponent, BirthDatesComponent, GroupsBoxComponent, LigBartarComponent, ComponentLinkComponent, FirstPageNewsComponent, ExternalNewsComponent, FacilitySlidesComponent, GroupsNewsComponent, OccasionItemsComponent]
})
export class FirstPageItemsComponent {
  constructor(private deviceService: DeviceService,
    private constantService: ConstantService,
    private sessionService: SessionService) { }

  screenMode: string = "";
  fullPageTheme: boolean = false;
  besmArabi: ToolIcon = this.constantService.icons.besmArabi;
  besmFarsi: ToolIcon = this.constantService.icons.besmFarsi;
  salavat: ToolIcon = this.constantService.icons.salavat;
  ayehIcon: ToolIcon = this.constantService.icons.ayehIcon;
  hadisIcon: ToolIcon = this.constantService.icons.hadisIcon;
  jokeIcon: ToolIcon = this.constantService.icons.jokeIcon;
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

  ngChange() {
    this.sessionService.setPageVisibleColumns(true, true, true, true, true);
  }

  ngOnInit() {
    this.screenMode = this.deviceService.screenMode;
    this.data = this.sessionService.data;
  }
}
