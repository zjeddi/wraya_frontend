import { DeviceService } from '../../services/device.service';
import { MenuService } from '../../services/menu.service';
import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, TemplateRef, inject } from '@angular/core';
import { NgbOffcanvas } from '@ng-bootstrap/ng-bootstrap';
import { MenuItemData } from '../../models/bootstrap/menu-item-data.model';
import { AuthService } from '../../services/auth.service';
import { NgbCollapseModule } from '@ng-bootstrap/ng-bootstrap';
import { IconsModule } from './../icons/icons.module';
import { MapLinks } from '../../models/bootstrap/map-links.model';

@Component({
    selector: 'app-menu-bar',
    standalone: true,
    templateUrl: './menu-bar.component.html',
    styleUrl: './menu-bar.component.less',
    imports: [ CommonModule, NgbCollapseModule, IconsModule ]
})
export class MenuBarComponent implements OnChanges {
  menus: Array<MenuItemData> = [];
  @Input() info: Array<MenuItemData> = [];
  @Input() mapLinks: MapLinks = new MapLinks();
  screenmode: string = "";
	private offcanvasService = inject(NgbOffcanvas);

  constructor(public authService: AuthService,
    private menuService: MenuService,
    private deviceService: DeviceService) {}

  mainMenuClick(menu: any) {
    if (menu.link) {
      this.menuService.menuClick(menu);
    }
  }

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
    this.menus = this.menuService.getMenus(this.info, this.mapLinks, false);
  }

  openOffcanvasMenu(content: TemplateRef<any>) {
    this.offcanvasService.open(content, { position: 'start' });
  }
}
