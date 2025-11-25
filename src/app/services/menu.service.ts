import { Injectable } from '@angular/core';
import { DeviceService } from './device.service';
import { MenuItemData } from '../models/bootstrap/menu/menu-item-data.model';
import { ScreenMode } from '../models/enums/ScreenMode';
import { SubmenuItemData } from '../models/bootstrap/menu/submenu-item-data.model';
import { SubSubmenuItemData } from '../models/bootstrap/menu/sub-submenu-item-data.model';
import { SessionService } from './session.service';
import { Router } from '@angular/router';
import { MapLinks } from '../models/bootstrap/maplink/map-links.model';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  menus: Array<MenuItemData> = [];

  constructor(private router: Router, 
    private deviceService: DeviceService,
    private sessionService: SessionService) { }

  uncollapse(menus: any) {
    for (let i = 0; i < menus.length; i++) {
      let menu = menus[i];
      if (menu.link === "") {
        menu.showmenu = false;
      }
      for (let j = 0; j < menu.submenus.length; j++) {
        let submenu = menu.submenus[j];
        if (submenu.link === "") {
          submenu.showmenu = false;
        }
        for (let k = 0; k < submenu.submenus.length; k++) {
          let subsubmenu = submenu.submenus[k];
          if (subsubmenu.link === "") {
            subsubmenu.showmenu = false;
          }
        }
      }
    }
  }

  menuClick(menu: any) {
    let mlink = menu.link;
    if (this.sessionService.data.menuRedirect) {
        const mredirects = this.sessionService.data.menuRedirect.split('|');
        for (let i = 0; i < mredirects.length; i++) {
            const mredirect = mredirects[i].split('=');
            if (mredirect[0] == mlink) {
                mlink = mredirect[1];
            }
        }
    }
    if (mlink === "../") {
      window.location.href = mlink;
    } else if (mlink.startsWith("https") || mlink.startsWith("http")) {
      window.location.href = mlink;
    } else {
      this.router.navigate([mlink]);
    }
  }

  getMenus(info: Array<MenuItemData>, mapLinks: MapLinks, showOnlyOneSubmenus: boolean, updateTitles: boolean = false): Array<MenuItemData> {
    let menus: Array<MenuItemData> = [];

    if (!this.sessionService.data.app) {
      this.processMapLinks(mapLinks, menus);
    }

    for (let i = 0; i < info.length; i++) {
      const imenu = info[i];
      const menu: MenuItemData = {
        id: "vmenu" + menus.length, 
        maplink: false,
        title: updateTitles ? this.updateTitle(imenu.title) : imenu.title,
        setting: imenu.setting,
        link: imenu.link,
        icon: imenu.icon,
        function: imenu.function,
        display: true,
        ispublic: true,
        disabled: imenu.disabled,
        showmenu: false,
        submenus: [],
        items: [],
        hasSubmenus: false 
      };
      this.setMenuDisplaySettings(menu);
      if (menu.display) {
          menus.push(menu);
      }

      for (let j = 0; j < imenu.submenus.length; j++) {
        const ismenu = imenu.submenus[j];
        const subm: SubmenuItemData = {
          title: updateTitles ? this.updateTitle(ismenu.title) : ismenu.title,
          setting: ismenu.setting,
          link: ismenu.link, 
          icon: ismenu.icon, 
          function: ismenu.function, 
          display: true, 
          ispublic: imenu.ispublic, 
          disabled: ismenu.disabled, 
          showmenu: false, 
          submenus: [], 
          items: [], 
          hasSubmenus: false 
        };
        this.setMenuDisplaySettings(subm);
        if (subm.display) {
            menu.submenus.push(subm);
            menu.items.push(subm);
        }
        for (let k = 0; k < ismenu.submenus.length; k++) {
          const issmenu = ismenu.submenus[k];
          const subSubm : SubSubmenuItemData = { 
            title: updateTitles ? this.updateTitle(issmenu.title) : issmenu.title,
            setting: issmenu.setting, 
            link: issmenu.link, 
            icon: "", 
            function: 
            issmenu.function, 
            display: true, 
            ispublic: ismenu.ispublic, 
            disabled: issmenu.disabled, 
            showmenu: false 
          };
          this.setMenuDisplaySettings(subSubm);
          if (subSubm.display) {
            subm.submenus.push(subSubm);
            subm.items.push(subSubm);
          }
        }
      }
    }

    for (let i = 0; i < menus.length; i++) {
      let menu = menus[i];

      for (let j = 0; j < menu.submenus.length; j++) {
          let subm = menu.submenus[j];

          subm.hasSubmenus = (subm.submenus.length > 1);
          menu.hasSubmenus = (menu.submenus.length > 1 || subm.submenus.length > 0);
          if (!menu.hasSubmenus) {
              menu.link = subm.link;
              if (!showOnlyOneSubmenus) {
                  menu.title = subm.title;
              }
          }
      }
    }

    // Object.assign(this.sessionService.data.config.menus, ...menus);
    return menus;
  }

  public setMenuDisablitySettings(control: number) {
    const msg = ((control & 64) === 64);
    const calendar = ((control & 128) === 128);
    const karbarg = ((control & 256) === 256);
    const report = ((control & 512) === 512);
    const homework = ((control & 1024) === 1024);
    const principal = ((control & 2048) === 2048);
    const finance = ((control & 4096) === 4096);
    const texam = ((control & 8192) === 8192);
    const dexam = ((control & 16384) === 16384);
    const vote = ((control & 32768) === 32768);
    const food = ((control & 65536) === 65536);

    for (let i = 0; i < this.menus.length; i++) {
      const menu = this.menus[i];
      if (!menu.ispublic) {
        for (let j = 0; j < menu.submenus.length; j++) {
          let subM = menu.submenus[j];

          if (subM.function === "Message") {
              subM.disabled = !msg;
          } else if (subM.function === "ECalendar") {
              subM.disabled = !calendar;
          } else if (subM.function === "Karbarg") {
              subM.disabled = !karbarg;
          } else if (subM.function === "Report") {
              subM.disabled = !report;
          } else if (subM.function === "Homework") {
              subM.disabled = !homework;
          } else if (subM.function === "Discipline") {
              subM.disabled = !principal;
          } else if (subM.function === "Finance") {
              subM.disabled = !finance;
          } else if (subM.function === "Exam") {
              subM.disabled = !texam;
          } else if (subM.function === "DExam") {
              subM.disabled = !dexam;
          } else if (subM.function === "Vote") {
              subM.disabled = !vote;
          } else if (subM.function === "FoodReserve") {
              subM.disabled = !food;
          }
        }
      }
    }
  }

  private setMenuDisplaySettings(item: any) {
    item.display = false;
    if (item.title) {
      item.ispublic = ((item.setting & 1) === 1);
      if (this.deviceService.screenMode === ScreenMode.EXTRA_SMALL) {
          item.display = ((item.setting & 2) === 2);
      }
      else if (this.deviceService.screenMode === ScreenMode.SMALL) {
          item.display = ((item.setting & 4) === 4);
      }
      else {
          item.display = true;
      }
    }
  } 
  
  private updateTitle(title: string): string {
    return title.replace("@", "").replace("#", "");
  }

  processMapLinks(mapLinks: MapLinks, menus: MenuItemData[]) {
    if (mapLinks.item0.link || mapLinks.item1.link || mapLinks.item2.link) {
      if (mapLinks.item0.title && mapLinks.item0.link) {
        const menu: MenuItemData = {
          id: "vmenu" + menus.length,
          maplink: true, 
          title: mapLinks.item0.title,
          setting: 7,
          link: mapLinks.item0.link,
          icon: '',
          function: 'complex',
          display: true,
          ispublic: true,
          disabled: false,
          showmenu: false,
          submenus: [],
          items: [],
          hasSubmenus: false 
        };
         menus.push(menu);
      }
      if (mapLinks.item1.title && mapLinks.item1.link) {
        const menu: MenuItemData = {
          id: "vmenu" + menus.length,
          maplink: true,
          title: mapLinks.item1.title,
          setting: 7, 
          link: mapLinks.item1.link,
          icon: '', 
          function: 'complex', 
          display: true, 
          ispublic: true, 
          disabled: false, 
          showmenu: false, 
          submenus: [], 
          items: [], 
          hasSubmenus: false 
        };
        menus.push(menu);
      }
      if (mapLinks.item2.title && mapLinks.item2.link) {
        const menu: MenuItemData = {
          id: "vmenu" + menus.length,
          maplink: true,
          title: mapLinks.item2.title,
          setting: 7,
          link: mapLinks.item2.link,
          icon: '',
          function: 'complex',
          display: true,
          ispublic: true,
          disabled: false,
          showmenu: false,
          submenus: [],
          items: [],
          hasSubmenus: false
        };
        menus.push(menu);
      }
    }
  }
}
