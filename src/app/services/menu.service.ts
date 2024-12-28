import { Injectable } from '@angular/core';
import { DeviceService } from './device.service';
import { MenuItemData } from '../models/bootstrap/menu-item-data.model';
import { ScreenMode } from '../models/enums/ScreenMode';
import { SubmenuItemData } from '../models/bootstrap/submenu-item-data.model';
import { SubSubmenuItemData } from '../models/bootstrap/sub-submenu-item-data.model';
import { SessionService } from './session.service';
import { Router } from '@angular/router';
import { MapLinks } from '../models/bootstrap/map-links.model';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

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
    var mlink = menu.link;
    if (this.sessionService.data.menuRedirect !== "") {
        var mredirects = this.sessionService.data.menuRedirect.split('|');
        for (let i = 0; i < mredirects.length; i++) {
            var mredirect = mredirects[i].split('=');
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
      if (this.sessionService.data.app) {
        this.router.navigate([mlink], { queryParams: { app: "1"}});
      } else if (this.sessionService.data.gapp) {
        this.router.navigate([mlink], { queryParams: { gapp: "1"}});
      } else {
        this.router.navigate([mlink]);
      }
    }
  }

  getMenus(info: Array<MenuItemData>, mapLinks: MapLinks, showOnlyOneSubmenus: boolean, updateTitles: boolean = false): Array<MenuItemData> {
    let menus: Array<MenuItemData> = [];

    if (!this.sessionService.data.app && !this.sessionService.data.gapp) {
      this.processMapLinks(mapLinks, menus);
    }

    for (let i = 0; i < info.length; i++) {
      let imenu = info[i];
      let menu: MenuItemData = {
        id: "vmenu" + menus.length, 
        maplink: false,
        title: updateTitles ? this.updateTitle(imenu.title) : imenu.title,
        setting: imenu.setting,
        link: imenu.link,
        icon: imenu.icon,
        function: imenu.function,
        display: true,
        ispublic: true,
        disabled: false,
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
        let ismenu = imenu.submenus[j];
        let subm: SubmenuItemData = {
          title: updateTitles ? this.updateTitle(ismenu.title) : ismenu.title,
          setting: ismenu.setting,
          link: ismenu.link, 
          icon: "", 
          function: ismenu.function, 
          display: true, 
          ispublic: true, 
          disabled: false, 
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
          let issmenu = ismenu.submenus[k];
          let subSubm : SubSubmenuItemData = { 
            title: updateTitles ? this.updateTitle(issmenu.title) : issmenu.title,
            setting: issmenu.setting, 
            link: issmenu.link, 
            icon: "", 
            function: 
            issmenu.function, 
            display: true, 
            ispublic: true, 
            disabled: false, 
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

    return menus;
  }

  public setMenuDisablitySettings(control: number) {
    let msg = ((control & 64) === 64);
    let calendar = ((control & 128) === 128);
    let karbarg = ((control & 256) === 256);
    let report = ((control & 512) === 512);
    let homework = ((control & 1024) === 1024);
    let principal = ((control & 2048) === 2048);
    let finance = ((control & 4096) === 4096);
    let texam = ((control & 8192) === 8192);
    let dexam = ((control & 16384) === 16384);
    let vote = ((control & 32768) === 32768);

    let menus = this.sessionService.data.menus;
    for (let i = 0; i < menus.length; i++) {
        let menu = menus[i];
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
        let menu: MenuItemData = {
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
        let menu: MenuItemData = {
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
        let menu: MenuItemData = {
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
