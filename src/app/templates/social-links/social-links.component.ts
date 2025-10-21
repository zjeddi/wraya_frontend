import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges } from '@angular/core';
import { SocialLinks } from '../../models/social-links.model';
import { SessionService } from '../../services/session.service';
import { DeviceService } from '../../services/device.service';
import { DeviceType } from '../../models/enums/DeviceType';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap';

@Component({
    selector: 'app-social-links',
    imports: [CommonModule, NgbTooltip],
    templateUrl: './social-links.component.html',
    styleUrl: './social-links.component.less'
})
export class SocialLinksComponent implements OnChanges {
  @Input() socialLinks: SocialLinks = new SocialLinks();
  enamad = {id: "", code: ""};
  address: string = "";
  geo: string = "";
  showInstagram: boolean = false;
  screenMode!: string;

  constructor(private deviceService: DeviceService, private sessionService: SessionService) {
    this.showInstagram = this.sessionService.data.config.showInstagram;
    this.screenMode = this.deviceService.screenMode;
    if (this.sessionService.data.config.contact.faddress) {
      this.address = this.sessionService.data.config.contact.faddress;
      if (this.sessionService.data.config.contact.zip) {
        this.address += "   کد پستی : " + this.sessionService.data.config.contact.zip;
      }
    }
    if (this.sessionService.data.config.contact.longitude) {
      this.geo = this.sessionService.data.config.contact.longitude + "," + this.sessionService.data.config.contact.latitude;
    }
  }

  ngOnChanges() {
    if (this.socialLinks.enamad) {
      this.enamad.id = this.socialLinks.enamad.split('_')[0];
      this.enamad.code = this.socialLinks.enamad.split('_')[1];
    }
  }

  getSocialIcon() {
    if (this.deviceService.deviceType === DeviceType.MOBILE) {
      return (this.socialLinks.totalItems > 3) ? "SmallIcon" : "MediumIcon";
    } else if (this.deviceService.deviceType === DeviceType.TABLET) {
      return (this.socialLinks.totalItems > 5) ? "MediumIcon" : "Icon";
    }
    return "Icon";
  }

  public soroushLink(): string {
    return "https://splus.ir/" + this.socialLinks.soroush;
  }

  public eitaaLink(): string {
    return "https://eitaa.com/" + this.socialLinks.eitaa;
  }

  public balehLink(): string {
    return "https://ble.ir/" + this.socialLinks.baleh;
  }

  public gapLink(): string {
    return "https://gap.im/" + this.socialLinks.gap;
  }

  public igapLink(): string {
    return "https://profile.igap.net/" + this.socialLinks.igap;
  }

  public rubikaLink(): string {
    return "https://mychannels.ir/rubika/" + this.socialLinks.rubika;
  }

  public aparatLink(): string {
    return "https://aparat.com/" + this.socialLinks.aparat;
  }

  public telegramLink(): string {
    return "https://telegram.me/" + this.socialLinks.telegram;
  }

  public instagramLink(): string {
    return "https://instagram.com/" + this.socialLinks.instagram;
  }

  public shadLink(): string {
    return "https://shad.ir/joinc/" + this.socialLinks.shad;
  }

  public phoneLink(): string {
    let mainPhone: string = this.socialLinks.phone.split(',')[0];
    return "tel:" + mainPhone;
  }

  public mapLink(): string {
    if (this.deviceService.deviceType === DeviceType.MOBILE) {
      return "geo:" + this.geo;
    } else {
      return "http://www.google.com/maps/place/" + this.geo;
    }
  }
}
