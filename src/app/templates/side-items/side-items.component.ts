import { ConstantService } from '../../services/constant.service';
import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { CounterInfoComponent } from "../counter-info/counter-info.component";
import { PrayBoxComponent } from "../pray-box/pray-box.component";
import { FriendsBoxComponent } from "../friends-box/friends-box.component";
import { PoemBoxComponent } from "../poem-box/poem-box.component";
import { HadisBoxComponent } from "../hadis-box/hadis-box.component";
import { QuotationBoxComponent } from "../quotation-box/quotation-box.component";
import { VerboseBoxComponent } from "../verbose-box/verbose-box.component";
import { JokeBoxComponent } from "../joke-box/joke-box.component";
import { LigBartarComponent } from "../lig-bartar/lig-bartar.component";
import { ExternalNewsComponent } from "../external-news/external-news.component";
import { DateBoxComponent } from "../date-box/date-box.component";
import { WeatherBoxComponent } from "../weather-box/weather-box.component";
import { BirthDatesComponent } from "../birth-dates/birth-dates.component";
import { GroupsBoxComponent } from "../groups-box/groups-box.component";
import { ComponentLinkComponent } from "../component-link/component-link.component";
import { ToolIconComponent } from "../tool-icon/tool-icon.component";
import { ToolIcon } from '../../models/tool-icon.model';
import { AdvBoxComponent } from "../adv-box/adv-box.component";
import { HtmPageComponent } from "../../htm-page/htm-page.component";
import { VoteBoxComponent } from "../vote-box/vote-box.component"
import { SideItem } from '../../models/bootstrap/side-item.model';
import { MashahirBoxComponent } from "../mashahir-box/mashahir-box.component";

@Component({
    selector: 'app-side-items',
    standalone: true,
    templateUrl: './side-items.component.html',
    styles: ``,
    imports: [CommonModule, VoteBoxComponent, CounterInfoComponent, PrayBoxComponent, FriendsBoxComponent, PoemBoxComponent, HadisBoxComponent, QuotationBoxComponent, VerboseBoxComponent, JokeBoxComponent, LigBartarComponent, ExternalNewsComponent, DateBoxComponent, WeatherBoxComponent, BirthDatesComponent, GroupsBoxComponent, ComponentLinkComponent, ToolIconComponent, AdvBoxComponent, HtmPageComponent, MashahirBoxComponent]
})

export class SideItemsComponent {
  constructor(private constantService: ConstantService) { }

  @Input() items: Array<SideItem> = [];
  @Input() direction: string = "";

  yearPoem: ToolIcon = this.constantService.icons.yearPoem;
  farajPray: ToolIcon = this.constantService.icons.farajPray;
}
