import { SessionService } from '../../services/session.service';
import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { LeafletModule } from '@asymmetrik/ngx-leaflet';
import { Icon, icon, latLng, marker, tileLayer } from 'leaflet';
import { FacilitySlidesComponent } from "../facility-slides/facility-slides.component";
import { OccasionItemsComponent } from "../occasion-items/occasion-items.component";
import { DeviceService } from '../../services/device.service';
import { ContactInfo } from '../../models/contact-info.model';
import { FriendItem } from '../../models/friend-item.model';
import { Counter } from '../../models/counter.model';
import { PrayInfo } from '../../models/pray-info.model';
import { Weather } from '../../models/weather.model';
import { PrayBoxComponent } from "../pray-box/pray-box.component";
import { CounterInfoComponent } from "./counter-info/counter-info.component";
import { WeatherBoxComponent } from "../weather-box/weather-box.component";
import { ContactInfoComponent } from "./contact-info/contact-info.component";
import { FriendsBoxComponent } from "../friends-box/friends-box.component";
import { SchoolCounterComponent } from "../school-counter/school-counter.component";
import { DeviceType } from '../../models/enums/DeviceType';

@Component({
    selector: 'app-row-items',
    templateUrl: './row-items.component.html',
    styleUrl: './row-items.component.less',
    imports: [CommonModule, LeafletModule, FacilitySlidesComponent, OccasionItemsComponent, PrayBoxComponent, CounterInfoComponent, WeatherBoxComponent, ContactInfoComponent, FriendsBoxComponent, SchoolCounterComponent]
})
export class RowItemsComponent {
  @Input() className: string = "";
  @Input() pageItems: Array<string> = [];
  occasions: Array<any> = [];
  islides: Array<any> = [];
  screenMode: string = "";
  contactInfo: ContactInfo = new ContactInfo();
  friends: Array<FriendItem> = [];
  counter: Counter = new Counter();
  pray: PrayInfo = new PrayInfo();
  weather: Weather = new Weather();
  schoolcounters: any = {};
  friendsTitle: string = "";

  mapOptions: object = {};
  
  constructor(private deviceService: DeviceService, private sessionService: SessionService) { }

  async ngOnInit() {
    this.screenMode = this.deviceService.screenMode;
    this.occasions = this.sessionService.data.occasions;
    this.islides = this.sessionService.data.config.islides;
    this.friendsTitle = this.sessionService.data.config.linkstitle;
    this.friends = this.sessionService.data.friends;
    this.counter = this.sessionService.data.counter;
    this.pray = this.sessionService.data.pray;
    this.weather = this.sessionService.data.weather;
    this.contactInfo = this.sessionService.data.config.contact;
    this.schoolcounters = this.sessionService.data.config.schoolcounters;

    this.mapOptions = {
      layers: [
        tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '...' }),
        marker([parseFloat(this.contactInfo.longitude), parseFloat(this.contactInfo.latitude) ], {
          icon: icon({
            ...Icon.Default.prototype.options,
            iconUrl: 'assets/marker-icon.png',
            iconRetinaUrl: 'assets/marker-icon-2x.png',
            shadowUrl: 'assets/marker-shadow.png'
           })
        })
      ],
      zoom: 15,
      center: latLng(parseFloat(this.contactInfo.longitude), parseFloat(this.contactInfo.latitude))
    };

    if (this.className === "PageHeader") {

    } else if (this.className === "PageFooter") {

    } else if (this.className === "FirstRow") {

    } else if (this.className === "LastRow") {

    }
  }

  public mapLink(): string {
    let geo = this.contactInfo.longitude + "," + this.contactInfo.latitude;
    if (this.deviceService.deviceType === DeviceType.MOBILE) {
      return "geo:" + geo;
    } else {
      return "http://www.google.com/maps/place/" + geo;
    }
  }
}