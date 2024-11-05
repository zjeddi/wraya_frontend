import { DeviceService } from '../../services/device.service';
import { MenuService } from '../../services/menu.service';
import { CommonModule } from '@angular/common';
import { Component, Input, TemplateRef, inject } from '@angular/core';
import { NgbModule, NgbOffcanvas } from '@ng-bootstrap/ng-bootstrap';
import { MenuItemData } from '../../models/bootstrap/menu-item-data.model';
import { AuthService } from '../../services/auth.service';
import { LoginBarComponent } from "../login-bar/login-bar.component";
import { NgbCollapseModule } from '@ng-bootstrap/ng-bootstrap';
import { IconsModule } from './../icons/icons.module';

@Component({
    selector: 'app-menu-bar',
    standalone: true,
    templateUrl: './menu-bar.component.html',
    styles: `bi {display: inline-block; width: 18px; height: 18px}`,
    imports: [ NgbModule, CommonModule, LoginBarComponent, NgbCollapseModule, IconsModule ]
})
export class MenuBarComponent {
  menus: Array<MenuItemData> = [];
  @Input() info: Array<MenuItemData> = [];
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

  mobileMenuClick(menu: any) {
    if (menu.link) {
      this.menuService.menuClick(menu);
      this.offcanvasService.dismiss('menu selected');
    } else {
      menu.showmenu = !menu.showmenu;
    }
  }

  ngAfterViewInit() {
    this.screenmode = this.deviceService.screenMode;
    this.menus = this.menuService.getMenus(this.info, false);
  }

  openOffcanvasMenu(content: TemplateRef<any>) {
    this.offcanvasService.open(content, { position: 'start' });
  }
}
