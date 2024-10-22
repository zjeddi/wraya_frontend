import { SocialLinks } from './models/social-links.model';
import { SecurityService } from './services/security.service';
import { SessionService } from './services/session.service';
import { ConstantService } from './services/constant.service';
import { BootstrapData } from './models/bootstrap/bootstrap-data.model';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet } from '@angular/router';
import { WebService } from './services/web.service';
import { SeoService } from './services/seo.service';
import { DeviceService } from './services/device.service';
import { SocialLinksComponent } from "./social-links/social-links.component";
import { RowItemsComponent } from "./row-items/row-items.component";
import { DeviceType } from './models/enums/DeviceType';
import { MetaTag } from './models/bootstrap/meta-tag.model';
import { SessionData } from './models/session-data.model';
import { MenuItemData } from './models/bootstrap/menu-item-data.model';
import { MenuBarComponent } from "./menu-bar/menu-bar.component";
import { LoginBarComponent } from "./login-bar/login-bar.component";
import { PageHeaderComponent } from "./page-header/page-header.component";
import { SideItemsComponent } from "./side-items/side-items.component";

@Component({
    selector: 'app-root',
    standalone: true,
    templateUrl: './app.component.html',
    styles: ``,
    imports: [CommonModule, RouterOutlet, SocialLinksComponent, RowItemsComponent, MenuBarComponent, LoginBarComponent, PageHeaderComponent, SideItemsComponent]
})
export class AppComponent {
  
  //pageVisibleColumns: PageVisibleColumns = new PageVisibleColumns();
  topRowItems: Array<string> = [];
  btmRowItems: Array<string> = [];
  bootstrapData: BootstrapData = new BootstrapData();
  socialLinks: SocialLinks = new SocialLinks();
  sessionData!: SessionData;
  menus: Array<MenuItemData> = [];

  constructor(private router: Router, 
    private seoService: SeoService, 
    private devicdService: DeviceService,
    private securityService: SecurityService,
    private webService: WebService,
    private constantService: ConstantService,
    public sessionService: SessionService) {
    //this.sessionService.setPageVisibleColumns(new PageVisibleColumns());
    /*this.sessionService.getPageVisibleColumns().subscribe( pageVisibleColumns => {
      this.pageVisibleColumns = pageVisibleColumns.value;
    });*/
  }
  
  async ngOnInit() {  
    this.devicdService.setDimensions();

    await this.webService.getBootStrapData().subscribe(
      response => {
        this.bootstrapData = response.entity;
        this.sessionService.loadData(this.bootstrapData, this.devicdService.deviceType);
        this.updateHeader(this.bootstrapData);
        this.loadStyle(this.bootstrapData.theme, this.bootstrapData.contact.css);
        this.loadIcon(this.bootstrapData.contact.icon);

        this.setRowItemsData();
      });
  }

  ngAfterViewInit() {
    this.router.navigate(['/firstpage']);
  }

  setRowItemsData() {
    this.menus = this.sessionService.data.menus;
    this.sessionData = this.sessionService.data;
    this.topRowItems = this.sessionService.data.toporder;
    this.btmRowItems = this.sessionService.data.bottomorder;
    this.socialLinks = this.sessionService.data.socialLinks;
  }

  updateHeader(bootstrapData: BootstrapData) {
    let dmetas: Array<string> = this.securityService.decode_b64(bootstrapData.contact.meta).split('|');
    let metas: Array<MetaTag> = [];
    for (let i = 0; i < dmetas.length; i++) {
      let dmeta = dmetas[i];
      if (dmeta !== "") {
        let mtag = new MetaTag();
        mtag.name = dmetas[i].split('=')[0].trim();
        mtag.content = dmetas[i].split('=')[1].trim();
        metas.push(mtag);
      }
    }
    this.seoService.updateHeader(bootstrapData.title, metas);
  }

  loadStyle(themenum: number, customCss: string) {
    let themeLink = document.getElementById("theme-link") as HTMLLinkElement;
    if (this.devicdService.deviceType === DeviceType.MOBILE) {
      themeLink.href = this.constantService.urls.themeUri + "Theme" + themenum + "/FStyle_Mobile_v2.css";
    }
    else {
      themeLink.href = this.constantService.urls.themeUri + "Theme" + themenum + "/FStyle_v2.css";
    }

    if (customCss !== "") {
      let head = document.getElementsByName("head")[0];
      const cssBlock = document.createElement("style");
      cssBlock.innerText = this.securityService.decode_b64(customCss);
      head.appendChild(cssBlock);
    }
  }

  loadIcon(inlineIcon: string) {
    if (inlineIcon !== "") {
      const head = document.getElementsByTagName('head')[0];

      const ico = document.createElement("link");
      ico.rel = "icon";
      ico.type = "image/x-icon";
      ico.href = "../T/" + this.bootstrapData.tprefix + "/icon.ico";

      head.appendChild(ico);
    }
  }
}