import { MenuItemData } from "../bootstrap/menu-item-data.model";
import { NewsItem } from "../news/news-item.model";
import { Config } from "./config.model";

export class GroupData {
    id: string = "";
    encId: string = "";
    htm: string = "";
    about: string = "";
    loaded: boolean = false;
    pageorder: Array<string> = [];
    config: Config = new Config();
    fpnews: Array<NewsItem> = [];
    newItems: Array<any> = [];
    menus: Array<MenuItemData> = [];
    theme: number = 0;
    ftitle: string = "";
    title: string = "";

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
        this.title = "";
    }
}
