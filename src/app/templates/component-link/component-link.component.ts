import { SessionService } from './../../services/session.service';
import { Component, Input } from '@angular/core';
import { ToolIconComponent } from "../tool-icon/tool-icon.component";
import { ToolIcon } from '../../models/tool-icon.model';
import { ConstantService } from '../../services/constant.service';
import { RouterLink } from '@angular/router';
import { IconsModule } from './../icons/icons.module';

@Component({
    selector: 'component-link',
    templateUrl: './component-link.component.html',
    styleUrl: './component-link.component.css',
    imports: [
      ToolIconComponent, 
      RouterLink, 
      IconsModule
    ]
})
export class ComponentLinkComponent {
  @Input() className: string = "";
  @Input() type: string = "";
  title!: string;
  icon!: string;
;

  constructor(private constantService: ConstantService,
    private sessionService: SessionService) { }

  getIcon(): ToolIcon {
    let ftitle = this.sessionService.data.config.imgalt;

    if (this.type === "Album") {
      this.title = "آلبوم عکس";
      this.icon = "card-image";
      return {class: "AlbumLinkIcon", title: ftitle + ", برای مشاهده آلبوم عکسها کليک کنيد", url: "album_v1.webp"} 
    } else if (this.type === "Reg") {
      this.title = "پيش ثبت نام";
      this.icon = "pencil-square";
      return {class: "RegLinkIcon", title: ftitle + ", برای پيش ثبت نام کليک کنيد", url: "reg_v1.webp"} 
    } else if (this.type === "Japp") { 
      this.title = "دعوت به همکاری";
      this.icon = "people";
      return {class: "JAppLinkIcon", title: ftitle + ", برای پر کردن فرم دعوت به همکاری کليک کنيد", url: "japp.webp"} 
    } else if (this.type === "Contact") { 
      this.title = "صفحه تماس";
      this.icon = "chat-text";
      return {class: "ContactLinkIcon", title: ftitle + ", برای تماس با ما کليک کنيد", url: "contact_v1.webp"} 
    } else if (this.type === "Success") { 
      this.title = "دستاوردها";
      this.icon = "award";
      return {class: "SuccessLinkIcon", title: ftitle + ", برای مشاهده دستاوردها کليک کنيد", url: "achievement.webp"} 
    } else if (this.type === "FalHafez") { 
      return {class: "FalHafez", title: ftitle + ", فال حافظ", url: "falhafez.webp"} 
    }
    
    return new ToolIcon();
  }
  
  getLink(): string {
    if (this.type === "Album") {
      return this.constantService.links.albumLink;
    } else if (this.type === "Reg") { 
      return this.constantService.links.regLink;
    } else if (this.type === "Japp") { 
      return this.constantService.links.jappLink;
    } else if (this.type === "Contact") { 
      return this.constantService.links.contactLink;
    } else if (this.type === "Success") { 
      return this.constantService.links.successLink; 
    } else if (this.type === "FalHafez") { 
      return this.constantService.urls.hafezOmenUri;
    }
  
    return "";
  }
}
