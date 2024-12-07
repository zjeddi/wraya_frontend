import { MapLinks } from "./map-links.model";
import { MenuItemData } from "./menu-item-data.model";
import { RegisterationData } from "./registeration-data.model";
import { PageContact } from './page-contact.model';
import { SlideItem } from './slide-item.model';
import { SideItem } from './side-item.model';

export class BootstrapData {
    title: string = "";
    redirectUrl: string = "";
    ftitle: string = "";
    theme: number = 0;
    changepass: boolean = false;
    url: string = "";
    stype: string = "";
    usertitle: string = "";
    ip: string = "";
    sid: number = 0;
    tprefix: string = "";
    headlines: number = 0;
    dimages: Array<SlideItem> = [];
    islides: Array<SlideItem> = [];
    dailynotes: string = "";
    managernotes: string = "";
    litems: Array<SideItem> = [];
    ritems: Array<SideItem> = [];
    maplinks: MapLinks = new MapLinks();
    pageSetting: string = "";
    egroups: string = "";
    sregdata: RegisterationData = new RegisterationData();
    jappdata: RegisterationData = new RegisterationData();
    menus: Array<MenuItemData> = [];
    hslides: Array<string> = [];
    contact: PageContact = new PageContact();
    tinfo: any;
    htm: string = "";
}
