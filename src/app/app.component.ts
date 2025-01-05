import { UtilService } from './services/util.service';
import { SocialLinks } from './models/social-links.model';
import { SessionService } from './services/session.service';
import { ConstantService } from './services/constant.service';
import { BootstrapData } from './models/bootstrap/bootstrap-data.model';
import { Component, HostBinding, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { WebService } from './services/web.service';
import { DeviceService } from './services/device.service';
import { RowItemsComponent } from "./templates/row-items/row-items.component";
import { DeviceType } from './models/enums/DeviceType';
import { MenuBarComponent } from "./templates/menu-bar/menu-bar.component";
import { LoginBarComponent } from "./templates/login-bar/login-bar.component";
import { PageHeaderComponent } from "./templates/page-header/page-header.component";
import { SideItemsComponent } from "./templates/side-items/side-items.component";
import { FormsModule } from '@angular/forms';
import { SpinnerService } from './services/spinner.service';
import { AuthService } from './services/auth.service';
import { CacheService } from './services/cache.service';
import { environment } from '../environments/environment';
import { SideItem } from './models/bootstrap/side-item.model';
import { SocialLinksComponent } from "./templates/social-links/social-links.component";
import { FooterMenuComponent } from "./templates/application/footer-menu/footer-menu.component";

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrl: './app.component.less',
    imports: [CommonModule, FormsModule, RouterOutlet, RowItemsComponent, MenuBarComponent, LoginBarComponent, PageHeaderComponent, SideItemsComponent, SocialLinksComponent, FooterMenuComponent]
})
export class AppComponent implements OnInit {
  @HostBinding('attr.app-version') appVersionAttr = environment.appVersion;
 
  screenMode: string = "";
  topRowItems: Array<string> = [];
  firstRowItems: Array<string> = [];
  litems: Array<SideItem> = [];
  ritems: Array<SideItem> = [];
  lastRowItems: Array<string> = [];
  btmRowItems: Array<string> = [];
  bootstrapData: BootstrapData = new BootstrapData();
  socialLinks: SocialLinks = new SocialLinks();
  previousUrl: any;
  currentUrl: any;
  maxHeight: string = "";

  constructor(private router: Router,
    private route: ActivatedRoute,
    public spinnerService: SpinnerService,
    private authService: AuthService, 
    private cacheService: CacheService, 
    private devicdService: DeviceService,
    private webService: WebService,
    private constantService: ConstantService,
    private utilService: UtilService,
    public sessionService: SessionService) {}

  async ngOnInit() {  
    this.devicdService.setDimensions();
    this.screenMode = this.devicdService.screenMode;

    let response = await this.webService.getBootStrapData();
    if (response) {
        this.bootstrapData = response.entity;
        if (this.bootstrapData.redirectUrl) {
          window.location.href = this.bootstrapData.redirectUrl;
        } else {
          this.sessionService.loadData(this.bootstrapData, this.devicdService.deviceType);
          this.updateHeaderTags(this.bootstrapData);

          this.setRowItemsData();
        }
    }

    this.route.queryParams.subscribe(params => {
      let wt = params["wt"];
      let uinfo = params["uinfo"].split(';');

      if (wt) {
        this.sessionService.data.app = true;
        this.authService.authenticated = true;
        this.authService.user.token = wt;
        this.authService.user.uname = uinfo[0];
        this.authService.user.name = uinfo[1];
        this.authService.user.family = uinfo[2];
        this.authService.user.ncode = uinfo[3];
        this.authService.user.scourse = uinfo[4];
        this.authService.user.ssemester = uinfo[5];
        this.authService.user.sclass = uinfo[6];
        this.authService.user.control = parseInt(uinfo[7]);
        const ncounters = parseInt(uinfo[8]);
        this.sessionService.loadNotification(ncounters);

        this.cacheService.setAuthData(this.authService.user);

        this.maxHeight = (this.devicdService.screenHeight - 70).toString() + "px";
        let themeLink = document.getElementById("theme-link") as HTMLLinkElement;
        themeLink.href = this.constantService.urls.themeUri + "Theme1000/FStyle_Mobile_v2.css";
      }
    });

    this.loadCacheData(); 
  }

  private setRowItemsData() {
    this.topRowItems = this.utilService.clone(this.sessionService.data.toporder);
    this.firstRowItems = this.utilService.clone(this.sessionService.data.firstroworder);
    this.litems = this.utilService.clone(this.sessionService.data.litems);
    this.ritems = this.utilService.clone(this.sessionService.data.ritems);
    this.lastRowItems = this.utilService.clone(this.sessionService.data.lastroworder);
    this.btmRowItems = this.utilService.clone(this.sessionService.data.bottomorder);
    this.socialLinks = this.utilService.clone(this.sessionService.data.socialLinks);
  }

  private updateHeaderTags(bootstrapData: BootstrapData) {
    /*try {
      let dmetas: Array<string> = this.securityService.decode_b64(bootstrapData.contact.meta).split('|');
      for (let i = 0; i < dmetas.length; i++) {
        let dmeta = dmetas[i];
        if (dmeta) {
          const mtname = dmetas[i].split('=')[0].trim();
          const mtcontent = dmetas[i].split('=')[1].trim();
          this.seoService.updateTag(mtname, mtcontent);
        }
      }
    } catch {
    }

    if (bootstrapData.contact.description) {
      this.seoService.updateTag("description", bootstrapData.contact.description);
    }
    if (bootstrapData.contact.keywords) {
      this.seoService.updateTag("keywords", bootstrapData.contact.keywords);
    }
    this.seoService.updateTitle(bootstrapData.title);

    if (bootstrapData.contact.css) {
      try {
        const css = this.securityService.decode_b64(bootstrapData.contact.css);
        this.seoService.updatecss(css);
      }
      catch {
      }
    }*/
  
    let themeLink = document.getElementById("theme-link") as HTMLLinkElement;
    if (this.devicdService.deviceType === DeviceType.MOBILE) {
      themeLink.href = this.constantService.urls.themeUri + "Theme" + this.bootstrapData.theme + "/FStyle_Mobile_v2.css";
    }
    else {
      themeLink.href = this.constantService.urls.themeUri + "Theme" + this.bootstrapData.theme + "/FStyle_v2.css";
    }
  }

  private loadCacheData() {
    let user = this.cacheService.getAuthData();
    if (user && user.uname) {
      this.authService.user = this.utilService.clone(user);
      this.authService.authenticated = true;
    } else if (this.authService.authenticated) {
      this.authService.logout();
    }
  }
}