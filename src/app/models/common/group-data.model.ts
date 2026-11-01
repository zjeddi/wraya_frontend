import { MenuItemData } from "../bootstrap/menu/menu-item-data.model";
import { NewsMetaItem } from "../news/news-meta-item.model";
import { Config } from "./config.model";

export class GroupData {
    id: string = "";
    encId: string = "";
    htm: string = "";
    about: string = "";
    loaded: boolean = false;
    pageorder: Array<string> = [];
    config: Config = new Config();
    fpnews: Array<NewsMetaItem> = [];
    newItems: Array<any> = [];
    menus: Array<MenuItemData> = [];
    theme: number = 0;
    ftitle: string = "";

    clear() {
        this.id = "";
        this.encId = "";
        this.htm = "";
        this.loaded = false;
        this.pageorder = [];
        this.fpnews = [];
        this.newItems = [];
        this.menus = [];
        this.theme = 0;
        this.ftitle = "";
    }
}
