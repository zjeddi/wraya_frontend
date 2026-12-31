import { ScreenMode } from './../../../models/enums/ScreenMode';
import { Component, Input } from '@angular/core';
import { ContactInfo } from '../../../models/contact-info.model';
import { IconsModule } from '../../icons/icons.module';
import { DeviceService } from '../../../services/device.service';
import { DeviceType } from '../../../models/enums/DeviceType';

@Component({
    selector: 'contact-info',
    imports: [
      IconsModule
    ],
    templateUrl: './contact-info.component.html',
    styleUrl: './contact-info.component.css'
})
export class ContactInfoComponent {

  @Input() contactInfo: ContactInfo = new ContactInfo();
  geo: string = "";
  screenMode: string = "";

  constructor(private deviceService: DeviceService) {}

  ngOnChanges() {
    if (this.contactInfo.longitude) {
      this.geo = this.contactInfo.longitude + "," + this.contactInfo.latitude;
    }
    this.screenMode = this.deviceService.screenMode;
  }

  public mapLink(): string {
    if (this.deviceService.deviceType === DeviceType.MOBILE) {
      return "geo:" + this.geo;
    } else {
      return "http://www.google.com/maps/place/" + this.geo;
    }
  }
}
