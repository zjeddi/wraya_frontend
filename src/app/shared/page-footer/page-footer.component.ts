import { Component } from '@angular/core';
import { ContactInfo } from '../../models/contact-info.model';
import { Counter } from '../../models/counter.model';
import { SocialLinks } from '../../models/social-links.model';
import { SocialLinksComponent } from "./social-links/social-links.component";
import { ContactInfoComponent } from "./contact-info/contact-info.component";
import { LeafletModule } from '@bluehalo/ngx-leaflet';
import { Icon, icon, latLng, marker, tileLayer } from 'leaflet';
import { DeviceType } from '../../models/enums/DeviceType';
import { SessionService } from '../../services/session.service';
import { DeviceService } from '../../services/device.service';

@Component({
  selector: 'page-footer',
  imports: [
    LeafletModule,
    SocialLinksComponent, 
    ContactInfoComponent
  ],
  templateUrl: './page-footer.component.html',
  styleUrl: './page-footer.component.css'
})
export class PageFooterComponent {
  contactInfo: ContactInfo = new ContactInfo();
  counter: Counter = new Counter();
  socialLinks: SocialLinks = new SocialLinks();
  mapOptions: object = {};
  hasMapCoordinates: boolean = false;  

  constructor(private deviceService: DeviceService, 
    private sessionService: SessionService) { }

  async ngOnInit() {
    this.socialLinks = this.sessionService.data.socialLinks;
    this.counter = this.sessionService.data.counter;
    this.contactInfo = this.sessionService.data.config.contact;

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

  mapLink(): string {
    let geo = this.contactInfo.longitude + "," + this.contactInfo.latitude;
    if (this.deviceService.deviceType === DeviceType.MOBILE) {
      return "geo:" + geo;
    } else {
      return "http://www.google.com/maps/place/" + geo;
    }
  }
}
