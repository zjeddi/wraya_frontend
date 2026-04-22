import { SessionService } from './../../services/session.service';
import { DeviceService } from '../../services/device.service';
import { MenuService } from '../../services/menu.service';
import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, TemplateRef, inject } from '@angular/core';
import { NgbOffcanvas } from '@ng-bootstrap/ng-bootstrap';
import { MenuItemData } from '../../models/bootstrap/menu/menu-item-data.model';
import { AuthService } from '../../services/auth.service';
import { NgbCollapseModule } from '@ng-bootstrap/ng-bootstrap';
import { IconsModule } from './../icons/icons.module';
import { MapLinks } from '../../models/bootstrap/maplink/map-links.model';

@Component({
    selector: 'app-menu-bar',
    templateUrl: './menu-bar.component.html',
    styleUrl: './menu-bar.component.less',
    imports: [CommonModule, NgbCollapseModule, IconsModule]
})
export class MenuBarComponent implements OnChanges {
  menus: Array<MenuItemData> = [];
  @Input() info: Array<MenuItemData> = [];
  @Input() main: boolean = true;
  @Input() mapLinks: MapLinks = new MapLinks();
  screenmode: string = "";
	private offcanvasService = inject(NgbOffcanvas);
  menuTitle: string = "";

  constructor(public authService: AuthService,
    private sessionService: SessionService,
    private menuService: MenuService,
    private deviceService: DeviceService) {}

  mobileMenuClick(menu: any, pmenu: any, psmenu: any) {
    if (menu.link) {
      this.menuService.menuClick(menu);
      this.offcanvasService.dismiss('menu selected');
    } else {
      if (!menu.showmenu) {
        if (pmenu === null && psmenu === null) {
          for (let i = 0; i < this.menus.length; i++) {
            if (this.menus[i].hasSubmenus) {
              this.menus[i].showmenu = false;
            }
          }
        } else if (pmenu !== null) {
          for (let j = 0; j < pmenu.submenus.length; j++) {
            if (pmenu.submenus[j].hasSubmenus) {
              pmenu.submenus[j].showmenu = false;
            }
          }
        }
      }
      menu.showmenu = !menu.showmenu;
    }
  }

  ngOnChanges() {
    this.screenmode = this.deviceService.screenMode;
    this.menuTitle = this.sessionService.data.config.menutitle;
    if (this.main) {
      if (this.menuService.menus.length === 0) {
        this.menus = this.menuService.getMenus(this.info, this.mapLinks, false);
        this.menuService.menus = this.menus;
      } else {
        this.menus = this.menuService.menus;
        if (this.authService.authenticated) {
          this.menuService.setMenuDisablitySettings(this.authService.user.control);
        }
      }
    } else {
      this.menus = this.menuService.getMenus(this.info, this.mapLinks, false);
    }
  }

  openOffcanvasMenu(content: TemplateRef<any>) {
    this.offcanvasService.open(content, { position: 'start' });
  }
}
