import { Component, Input } from '@angular/core';
import { ToolIconComponent } from "../tool-icon/tool-icon.component";
import { ToolIcon } from '../../models/tool-icon.model';
import { ConstantService } from '../../services/constant.service';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-component-link',
    templateUrl: './component-link.component.html',
    styles: ``,
    imports: [ToolIconComponent, RouterLink]
})
export class ComponentLinkComponent {
  constructor(private constantService: ConstantService) { }

  @Input() type: string = "";

  getIcon(): ToolIcon {
    if (this.type === "Album") {
        return {class: "AlbumLinkIcon", title: "برای مشاهده آلبوم عکسها کليک کنيد", url: "album.png"} 
    } else if (this.type === "Reg") { 
        return {class: "RegLinkIcon", title: "برای پيش ثبت نام کليک کنيد", url: "reg.png"} 
    } else if (this.type === "Japp") { 
        return {class: "JAppLinkIcon", title: "برای پر کردن فرم دعوت به همکاری کليک کنيد", url: "japp.png"} 
    } else if (this.type === "Contact") { 
      return {class: "ContactLinkIcon", title: "برای تماس با ما کليک کنيد", url: "contact.png"} 
    } else if (this.type === "Success") { 
      return {class: "SuccessLinkIcon", title: "برای مشاهده دستاوردها کليک کنيد", url: "success.png"} 
    } else if (this.type === "FalHafez") { 
      return {class: "FalHafez", title: "فال حافظ", url: "falhafez.png"} 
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

  getLinkClass(): string {
    if (this.type === "Album") {
      return "AlbumLink";
    } else if (this.type === "Reg") { 
      return "RegLink";
    } else if (this.type === "Japp") { 
      return "JappLink";
    } else if (this.type === "Contact") { 
      return "ContactLink";
    } else if (this.type === "Success") { 
      return "SuccessLink"; 
    } else if (this.type === "FalHafez") { 
      return "FalHafez";
    }
  
    return "";
  }
}
