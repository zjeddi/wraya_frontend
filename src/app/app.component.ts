import { UtilService } from './services/util.service';
import { SocialLinks } from './models/social-links.model';
import { SecurityService } from './services/security.service';
import { SessionService } from './services/session.service';
import { ConstantService } from './services/constant.service';
import { BootstrapData } from './models/bootstrap/bootstrap-data.model';
import { AfterViewInit, Component, HostBinding, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet } from '@angular/router';
import { WebService } from './services/web.service';
import { SeoService } from './services/seo.service';
import { DeviceService } from './services/device.service';
import { SocialLinksComponent } from "./templates/social-links/social-links.component";
import { RowItemsComponent } from "./templates/row-items/row-items.component";
import { DeviceType } from './models/enums/DeviceType';
import { MetaTag } from './models/bootstrap/meta-tag.model';
import { SessionData } from './models/common/session-data.model';
import { MenuBarComponent } from "./templates/menu-bar/menu-bar.component";
import { LoginBarComponent } from "./templates/login-bar/login-bar.component";
import { PageHeaderComponent } from "./templates/page-header/page-header.component";
import { SideItemsComponent } from "./templates/side-items/side-items.component";
import { FormsModule } from '@angular/forms';
import { SpinnerService } from './services/spinner.service';
import { AuthService } from './services/auth.service';
import { CacheService } from './services/cache.service';
import { environment } from '../environments/environment';

@Component({
    selector: 'app-root',
    standalone: true,
    templateUrl: './app.component.html',
    styleUrl: './app.component.less',
    imports: [CommonModule, FormsModule, RouterOutlet, SocialLinksComponent, RowItemsComponent, MenuBarComponent, LoginBarComponent, PageHeaderComponent, SideItemsComponent]
})
export class AppComponent implements OnInit, AfterViewInit {
  @HostBinding('attr.app-version') appVersionAttr = environment.appVersion;
 
  screenMode: string = "";
  topRowItems: Array<string> = [];
  btmRowItems: Array<string> = [];
  bootstrapData: BootstrapData = new BootstrapData();
  socialLinks: SocialLinks = new SocialLinks();
  sessionData: SessionData = new SessionData();
  loading = false;

  constructor(private router: Router,
    public spinnerService: SpinnerService,
    private seoService: SeoService, 
    private authService: AuthService, 
    private cacheService: CacheService, 
    private devicdService: DeviceService,
    private securityService: SecurityService,
    private webService: WebService,
    private constantService: ConstantService,
    private utilService: UtilService,
    public sessionService: SessionService) {
    }

  async ngOnInit() {  
    this.devicdService.setDimensions();
    this.screenMode = this.devicdService.screenMode;

    let response = await this.webService.getBootStrapData();
    if (response) {
        this.bootstrapData = response.entity;
        this.sessionService.loadData(this.bootstrapData, this.devicdService.deviceType);
        this.updateHeaderTags(this.bootstrapData);

        this.setRowItemsData();
    }

    this.loadCacheData();
  }

  ngAfterViewInit() {
    this.router.navigate(['/firstpage']);
  }

  private setRowItemsData() {
    this.sessionData = this.sessionService.data;
    this.topRowItems = this.sessionService.data.toporder;
    this.btmRowItems = this.sessionService.data.bottomorder;
    this.socialLinks = this.sessionService.data.socialLinks;
  }

  private updateHeaderTags(bootstrapData: BootstrapData) {
    let dmetas: Array<string> = this.securityService.decode_b64(bootstrapData.contact.meta).split('|');
    if (bootstrapData.contact.description) {
      this.seoService.updateTag("description", bootstrapData.contact.description);
    }
    if (bootstrapData.contact.keywords) {
      this.seoService.updateTag("keywords", bootstrapData.contact.keywords);
    }
    for (let i = 0; i < dmetas.length; i++) {
      let dmeta = dmetas[i];
      if (dmeta) {
        const mtname = dmetas[i].split('=')[0].trim();
        const mtcontent = dmetas[i].split('=')[1].trim();
        this.seoService.updateTag(mtname, mtcontent);
      }
    }
    this.seoService.updateTitle(bootstrapData.title);
    if (bootstrapData.contact.icon) {
      const icon = this.utilService.getFilePath("../T/" + this.bootstrapData.tprefix + "/icon.ico");
      this.seoService.updateIcon(icon);
    }
    if (bootstrapData.contact.css) {
      const css = this.securityService.decode_b64(bootstrapData.contact.css);
      this.seoService.updatecss(css);
    }
  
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