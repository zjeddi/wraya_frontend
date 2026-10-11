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
  description!: string;

  constructor(private constantService: ConstantService,
    private sessionService: SessionService) { }

  getIcon(): ToolIcon {
    let ftitle = this.sessionService.data.config.imgalt;

    if (this.type === "Album") {
      this.title = "آلبوم عکس";
      this.icon = "card-image";
      this.description = "به منظور مشاهده تصاویر و رویدادهای ما، اینجا را کلیک نمایید";
      return {class: "AlbumLinkIcon", title: ftitle + ", برای مشاهده آلبوم عکسها، اينجا را کليک کنيد", url: "album_v1.webp"}
    } else if (this.type === "Reg") {
      this.title = "پيش ثبت نام";
      this.icon = "pencil-square";
      this.description = "جهت آغاز فرآيند پيش ثبت نام، اينجا را کليک کنيد";
      return {class: "RegLinkIcon", title: ftitle + ", برای شروع فرآيند پيش ثبت نام، اينجا را کليک کنيد", url: "reg_v1.webp"}
    } else if (this.type === "Japp") {
      this.title = "دعوت به همکاری";
      this.icon = "people";
      this.description = "براي همکاري با ما، لطفا فرم دعوت به همکاري را پر کنيد";
      return {class: "JAppLinkIcon", title: ftitle + ", برای پر کردن فرم دعوت به همکاری، اينجا را کليک کنيد", url: "japp.webp"}
    } else if (this.type === "Contact") {
      this.title = "صفحه تماس";
      this.icon = "chat-text";
      this.description = "برای برقراری ارتباط با ما و ارسال پیام، اينجا را کليک کنيد";
      return {class: "ContactLinkIcon", title: ftitle + ", برای تماس با ما و ارسال پيامتان، اينجا را کليک کنيد", url: "contact_v1.webp"}
    } else if (this.type === "Success") {
      this.title = "دستاوردها";
      this.icon = "award";
      this.description = "افتخارات و دستاوردهاي ما را ببينيد";
      return {class: "SuccessLinkIcon", title: ftitle + ", برای مشاهده افتخارات و دستاوردهای مجموعه، اينجا را کليک کنيد", url: "achievement.webp"}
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
    }

    return "";
  }
}