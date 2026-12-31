import { SessionService } from '../../services/session.service';
import { Component, Input } from '@angular/core';
import { LeafletModule } from '@bluehalo/ngx-leaflet';
import { Icon, icon, latLng, marker, tileLayer } from 'leaflet';
import { FacilitySlidesComponent } from "../facility-slides/facility-slides.component";
import { OccasionItemsComponent } from "../occasion-items/occasion-items.component";
import { DeviceService } from '../../services/device.service';
import { ContactInfo } from '../../models/contact-info.model';
import { Counter } from '../../models/counter.model';
import { DeviceType } from '../../models/enums/DeviceType';
import { SchoolCounterComponent } from "../school-counter/school-counter.component";
import { ContactInfoComponent } from "./contact-info/contact-info.component";
import { SocialLinksComponent } from './social-links/social-links.component';
import { SocialLinks } from '../../models/social-links.model';
@Component({
    selector: 'row-items',
    templateUrl: './row-items.component.html',
    styleUrl: './row-items.component.css',
    imports: [
      LeafletModule,
      FacilitySlidesComponent,
      OccasionItemsComponent,
      SchoolCounterComponent,
      ContactInfoComponent,
      SocialLinksComponent
    ]
})
export class RowItemsComponent {
  @Input() className: string = "";
  @Input() pageItems: Array<string> = [];
  occasions: Array<any> = [];
  islides: Array<any> = [];
  screenMode: string = "";
  contactInfo: ContactInfo = new ContactInfo();
  counter: Counter = new Counter();
  schoolcounters: any = {};
  socialLinks: SocialLinks = new SocialLinks();
  mapOptions: object = {};
  hasMapCoordinates: boolean = false;  

  constructor(private deviceService: DeviceService, 
    private sessionService: SessionService) { }

  async ngOnInit() {
    this.screenMode = this.deviceService.screenMode;
    this.occasions = this.sessionService.data.occasions;
    this.islides = this.sessionService.data.config.islides;

    if (this.className === "PageFooter") {
      this.counter = this.sessionService.data.counter;
      this.contactInfo = this.sessionService.data.config.contact;
      this.schoolcounters = this.sessionService.data.config.schoolcounters;
      this.socialLinks = this.sessionService.data.socialLinks;

      const latitude = Number(this.contactInfo.latitude);
      const longitude = Number(this.contactInfo.longitude);

      this.hasMapCoordinates =
          this.contactInfo.latitude !== null &&
          this.contactInfo.latitude !== undefined &&
          this.contactInfo.latitude !== '' &&
          this.contactInfo.longitude !== null &&
          this.contactInfo.longitude !== undefined &&
          this.contactInfo.longitude !== '' &&
          Number.isFinite(latitude) &&
          Number.isFinite(longitude);

      if (this.hasMapCoordinates) {
        this.mapOptions = {
          layers: [
            tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '...' }),
            marker([parseFloat(this.contactInfo.longitude), parseFloat(this.contactInfo.latitude) ], {
              icon: icon({
                ...Icon.Default.prototype.options,
                iconUrl: 'https://resource.webthinker.net/rayaschool/images/map/marker-icon.png',
                iconRetinaUrl: 'https://resource.webthinker.net/rayaschool/images/map/marker-icon-2x.png',
                shadowUrl: 'https://resource.webthinker.net/rayaschool/images/map/marker-shadow.png'
              })
            })
          ],
          zoom: 15,
          center: latLng(parseFloat(this.contactInfo.longitude), parseFloat(this.contactInfo.latitude))
        }
      }
    }
  }

  mapLink(): string {
    let geo = this.contactInfo.longitude + "," + this.contactInfo.latitude;
    if (this.deviceService.deviceType === DeviceType.MOBILE) {
      return "geo:" + geo;
    } else {
      return "http://www.google.com/maps/place/" + geo;
    }
  }
}