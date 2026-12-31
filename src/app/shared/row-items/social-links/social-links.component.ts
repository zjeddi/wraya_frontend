import { Component, Input, OnChanges } from '@angular/core';
import { SocialLinks } from '../../../models/social-links.model';
import { SessionService } from '../../../services/session.service';
import { IconsModule } from "../../icons/icons.module";

@Component({
    selector: 'social-links',
    imports: [
      IconsModule
    ],
    templateUrl: './social-links.component.html',
    styleUrl: './social-links.component.css'
})
export class SocialLinksComponent implements OnChanges {
  @Input() socialLinks: SocialLinks = new SocialLinks();
  enamad = {id: "", code: ""};
  showInstagram: boolean = false;
  screenMode!: string;

  constructor(private sessionService: SessionService) {
    this.showInstagram = this.sessionService.data.config.showInstagram;
  }

  ngOnChanges() {
    if (this.socialLinks.enamad) {
      this.enamad.id = this.socialLinks.enamad.split('_')[0];
      this.enamad.code = this.socialLinks.enamad.split('_')[1];
    }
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

  public emailLink() {
    return 'mailto:' + this.socialLinks.email;
  }
}
