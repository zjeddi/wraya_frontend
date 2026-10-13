import { UtilService } from './services/util.service';
import { SocialLinks } from './models/social-links.model';
import { SessionService } from './services/session.service';
import { ConstantService } from './services/constant.service';
import { Component, HostBinding, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationStart, Router, RouterOutlet } from '@angular/router';
import { WebService } from './services/web.service';
import { DeviceService } from './services/device.service';
import { RowItemsComponent } from "./templates/row-items/row-items.component";
import { MenuBarComponent } from "./templates/menu-bar/menu-bar.component";
import { LoginBarComponent } from "./templates/login-bar/login-bar.component";
import { PageHeaderComponent } from "./templates/page-header/page-header.component";
import { SideItemsComponent } from "./templates/side-items/side-items.component";
import { FormsModule } from '@angular/forms';
import { SpinnerService } from './services/spinner.service';
import { AuthService } from './services/auth.service';
import { CacheService } from './services/cache.service';
import { environment } from '../environments/environment';
import { SocialLinksComponent } from "./templates/social-links/social-links.component";
import { FooterMenuComponent } from "./application/components/footer-menu/footer-menu.component";
import { TitleBarComponent } from "./application/components/title-bar/title-bar.component";
import { BakBarComponent } from "./application/components/bak-bar/bak-bar.component";
import { ProfileBarComponent } from "./application/components/profile-bar/profile-bar.component";
import { AppreciationLinkComponent } from "./templates/appreciation/appreciation-link/appreciation-link.component";
import { HomeLinkComponent } from "./front-page/home-link/home-link.component";
import { MournLinkComponent } from "./front-page/mourn-link/mourn-link.component";
import { CommonModule } from '@angular/common';
import { DisableRightClickDirective } from './services/directives/disable-right-click.directive';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrl: './app.component.css',
    imports: [
      CommonModule,
      FormsModule, 
      RouterOutlet, 
      RowItemsComponent, 
      MenuBarComponent, 
      LoginBarComponent, 
      PageHeaderComponent, 
      SideItemsComponent, 
      SocialLinksComponent, 
      FooterMenuComponent, 
      TitleBarComponent, 
      BakBarComponent, 
      ProfileBarComponent, 
      AppreciationLinkComponent, 
      HomeLinkComponent, 
      MournLinkComponent,
      DisableRightClickDirective
    ]
})
export class AppComponent implements OnInit {
  @HostBinding('attr.app-version') appVersionAttr = environment.appVersion;

  screenMode: string = "";
  topRowItems: Array<string> = [];
  firstRowItems: Array<string> = [];
  litems: Array<string> = [];
  ritems: Array<string> = [];
  lastRowItems: Array<string> = [];
  btmRowItems: Array<string> = [];
  bootstrapData: any;
  socialLinks: SocialLinks = new SocialLinks();
  previousUrl: any;
  currentUrl: any;
  maxWidth!: string;
  maxHeight!: string;

  constructor(private router: Router,
    private route: ActivatedRoute,
    public spinnerService: SpinnerService,
    private authService: AuthService, 
    private cacheService: CacheService, 
    private deviceService: DeviceService,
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
    this.deviceService.setDimensions();
    this.screenMode = this.deviceService.screenMode;

    const response = await this.webService.getBootStrapData();
    if (response) {
        this.bootstrapData = response.entity;
        this.sessionService.loadData(this.bootstrapData, this.deviceService.deviceType);
        this.updateHeaderTags();

        this.setRowItemsData();
    }

    //Check for app data
    this.route.queryParams.subscribe(params => {
      let uinfo = params["uinfo"];

      if (uinfo) {
        let themeLink = document.getElementById("theme-link") as HTMLLinkElement;
        themeLink.href = this.constantService.urls.themeUri + "Theme1000/FStyle_app.css";
        this.maxHeight = (this.deviceService.screenHeight - 70).toString() + "px";
        this.maxWidth = (this.deviceService.screenWidth - 60).toString() + "px";

        this.authService.loadUser(uinfo);
      }
    });
    //Check for app data

    this.loadCacheData(); 
  }

  private setRowItemsData() {
    this.topRowItems = this.utilService.clone(this.sessionService.data.toporder);
    this.firstRowItems = this.utilService.clone(this.sessionService.data.firstroworder);
    this.litems = this.utilService.clone(this.sessionService.data.leftorder);
    this.ritems = this.utilService.clone(this.sessionService.data.rightorder);
    this.lastRowItems = this.utilService.clone(this.sessionService.data.lastroworder);
    this.btmRowItems = this.utilService.clone(this.sessionService.data.bottomorder);
    this.socialLinks = this.utilService.clone(this.sessionService.data.socialLinks);
  }

  private updateHeaderTags() {
    let themeLink = document.getElementById("theme-link") as HTMLLinkElement;
    themeLink.href = this.constantService.urls.themeUri + "Theme" + this.bootstrapData.config.theme + "/FStyle_v2.css";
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