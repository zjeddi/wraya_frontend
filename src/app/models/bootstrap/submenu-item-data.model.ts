import { SubSubmenuItemData } from "./sub-submenu-item-data.model";

export class SubmenuItemData {
    setting: number = 0;
    title: string = "";
    link: string = "";
    icon: string = "";
    function: string = "";
    display: boolean = false;
    ispublic: boolean = false;
    disabled: boolean = false;
    showmenu: boolean = false;
    submenus: Array<SubSubmenuItemData> = [];
    items: Array<SubSubmenuItemData> = [];
    hasSubmenus: boolean = false;
}
