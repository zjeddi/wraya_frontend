import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { SocialLinks } from '../../models/social-links.model';
import { SessionService } from '../../services/session.service';
import { DeviceService } from '../../services/device.service';
import { DeviceType } from '../../models/enums/DeviceType';

@Component({
    selector: 'app-social-links',
    imports: [CommonModule],
    templateUrl: './social-links.component.html',
    styleUrl: './social-links.component.less'
})
export class SocialLinksComponent {
  constructor(private deviceService: DeviceService, private sessionService: SessionService) { }

  @Input() socialLinks: SocialLinks = new SocialLinks();

  getSocialIcon() {
    if (this.deviceService.deviceType === DeviceType.MOBILE) {
      return (this.socialLinks.totalItems > 3) ? "SmallIcon" : "MediumIcon";
    } else if (this.deviceService.deviceType === DeviceType.TABLET) {
      return (this.socialLinks.totalItems > 5) ? "MediumIcon" : "Icon";
    }
    return "Icon";
  }
}
