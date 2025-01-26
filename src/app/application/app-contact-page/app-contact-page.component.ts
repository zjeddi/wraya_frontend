import { latLng } from 'leaflet';
import { UtilService } from './../../services/util.service';
import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DeviceService } from '../../services/device.service';
import { SessionService } from '../../services/session.service';
import { AuthService } from '../../services/auth.service';
import { WebService } from '../../services/web.service';
import { ContactInfo } from '../../models/contact-info.model';
import { SocialLinks } from '../../models/social-links.model';
import { DeviceType } from '../../models/enums/DeviceType';

@Component({
  selector: 'app-app-contact-page',
  imports: [FormsModule, CommonModule],
  templateUrl: './app-contact-page.component.html',
  styleUrl: './app-contact-page.component.less'
})
export class AppContactPageComponent implements OnInit {
  screenMode: string = "";
  umessage: string = "";
  contactInfo!: ContactInfo;
  socialLinks!: SocialLinks;
  title!: string;

  constructor(private deviceService: DeviceService, 
      private authService: AuthService,
      private utilService: UtilService,
      private sessionService: SessionService,
      private webService: WebService) { }

  async submitComment(form: NgForm) {
    if (form.valid) {
      let uname = this.authService.user.name + " " + this.authService.user.family;
      let response = await this.webService.postComment("contact", "", uname, "", "", this.umessage);
      if (response.entity) {
          this.utilService.modalAlert("پيام شما با موفقيت ارسال شد", "success", false);
          this.umessage = "";
      }
      else {
          this.utilService.modalAlert(response.message, "danger", false);
      }
    } else {
        this.utilService.alertIncompleteForm();
    }
  }

  ngOnInit() {
    this.screenMode = this.deviceService.screenMode;
    this.contactInfo = this.sessionService.data.config.contact;
    this.socialLinks = this.sessionService.data.socialLinks;
    this.title = this.sessionService.data.config.ftitle;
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
    return "https://profile.igap.net/join/" + this.socialLinks.igap;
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

  public phoneLink(): string {
    let mainPhone: string = this.socialLinks.phone.split(',')[0];
    return "tel:" + mainPhone;
  }

  public mapUri() {
      let name = this.title.replace("&", "and");
      let loc = this.contactInfo.longitude + "," + this.contactInfo.latitude;
      window.open("geo:0,0?q=" + loc + "(" + name + ")");
  }

}
