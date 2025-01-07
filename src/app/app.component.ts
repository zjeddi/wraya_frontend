import { SecurityService } from './services/security.service';
import { UtilService } from './services/util.service';
import { SocialLinks } from './models/social-links.model';
import { SessionService } from './services/session.service';
import { ConstantService } from './services/constant.service';
import { BootstrapData } from './models/bootstrap/bootstrap-data.model';
import { Component, HostBinding, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, NavigationStart, Router, RouterOutlet } from '@angular/router';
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
import { TitleBarComponent } from "./templates/application/title-bar/title-bar.component";
import { BakBarComponent } from "./templates/application/bak-bar/bak-bar.component";
import { ProfileBarComponent } from "./templates/application/profile-bar/profile-bar.component";

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrl: './app.component.less',
    imports: [CommonModule, FormsModule, RouterOutlet, RowItemsComponent, MenuBarComponent, LoginBarComponent, PageHeaderComponent, SideItemsComponent, SocialLinksComponent, FooterMenuComponent, TitleBarComponent, BakBarComponent, ProfileBarComponent]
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
    private securityService: SecurityService,
    private webService: WebService,
    private constantService: ConstantService,
    private utilService: UtilService,
    public sessionService: SessionService) {
      this.router.events.forEach((event) => {
        if(event instanceof NavigationStart) {
          this.sessionService.data.appFirstpage = (event.url.endsWith("app/menu"));
        }
      });
    }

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
          this.updateHeaderTags();

          this.setRowItemsData();
        }
    }

    //Check for app data
    this.route.queryParams.subscribe(params => {
      let uinfo = params["uinfo"];

      if (uinfo) {
        let themeLink = document.getElementById("theme-link") as HTMLLinkElement;
        themeLink.href = this.constantService.urls.themeUri + "Theme1000/FStyle_Mobile_v2.css";
        this.maxHeight = (this.devicdService.screenHeight - 70).toString() + "px";

        this.authService.loadUser(uinfo);
      }
    });
    //Check for app data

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

  private updateHeaderTags() {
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