import { SubmenuItemData } from "./submenu-item-data.model";

export class MenuItemData {
    id: string = "";
    maplink: boolean = false;
    setting: number = 0;
    title: string = "";
    link: string = "";
    icon: string = "";
    function: string = "";
    display: boolean = false;
    ispublic: boolean = false;
    disabled: boolean = false;
    showmenu: boolean = false;
    submenus: Array<SubmenuItemData> = [];
    items: Array<SubmenuItemData> = [];
    hasSubmenus: boolean = false;
  }
