import { UtilService } from './../../services/util.service';
import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { DeviceService } from '../../services/device.service';
import { SessionService } from '../../services/session.service';
import { AuthService } from '../../services/auth.service';
import { WebService } from '../../services/web.service';
import { ContactInfo } from '../../models/contact-info.model';
import { SocialLinks } from '../../models/social-links.model';

@Component({
  selector: 'app-contact-page',
  imports: [
    FormsModule
  ],
  templateUrl: './app-contact-page.component.html',
  styleUrl: './app-contact-page.component.css'
})
export class AppContactPageComponent implements OnInit {
  screenMode: string = "";
  umessage: string = "";
  submitting: boolean = false;
  contactInfo!: ContactInfo;
  socialLinks!: SocialLinks;
  title!: string;

  constructor(private deviceService: DeviceService,
      private authService: AuthService,
      private utilService: UtilService,
      private sessionService: SessionService,
      private webService: WebService) { }

  ngOnInit() {
    this.screenMode = this.deviceService.screenMode;
    this.contactInfo = this.sessionService.data.config.contact;
    this.socialLinks = this.sessionService.data.socialLinks;
    this.title = this.sessionService.data.config.ftitle;
  }

  async submitComment(form: NgForm) {
    if (this.submitting || !form.valid) {
      return;
    }

    this.submitting = true;
    try {
      const user = this.authService.user;
      const uname = `${user?.name ?? ""} ${user?.family ?? ""}`.trim();
      const response = await this.webService.postComment("contact", "", uname, "", "", this.umessage.trim());

      if (response.entity) {
        await this.utilService.modalAlert("پیام شما با موفقیت ارسال شد", "success", false);
        form.resetForm();
        this.umessage = "";
      }
      else {
        await this.utilService.modalError(response.message, "danger", false);
      }
    }
    catch {
      await this.utilService.modalError("ارسال پیام ناموفق بود. لطفاً دوباره تلاش کنید", "danger", false);
    }
    finally {
      this.submitting = false;
    }
  }

  /** Keeps digits and a leading "+" only, so the link is a valid tel: URI. */
  private cleanNumber(value: string | undefined | null): string {
    return (value ?? "").replace(/[^\d+]/g, "");
  }

  /** Uses the same number that is displayed on the page, with socialLinks as a fallback. */
  public phoneLink(): string {
    const main = this.contactInfo?.mainPhone || this.socialLinks?.phone?.split(",")[0];
    return "tel:" + this.cleanNumber(main);
  }

  public smsLink(): string {
    return "sms:" + this.cleanNumber(this.contactInfo?.sms);
  }

  public emailLink(): string {
    return "mailto:" + (this.contactInfo?.email ?? "").trim();
  }

  /** geo: URIs are latitude,longitude (the original had them reversed). */
  public mapLink(): string {
    const loc = this.contactInfo.latitude + "," + this.contactInfo.longitude;
    const name = encodeURIComponent(this.title ?? "");
    return `geo:0,0?q=${loc}(${name})`;
  }

}