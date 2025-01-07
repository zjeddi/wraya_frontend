import { UserNotifications } from './user-notifications.model';
import { AdvItem } from "../adv-item.model";
import { Ayeh } from "../ayeh.model";
import { BirthDate } from "../birth-date.model";
import { MenuItemData } from "../bootstrap/menu-item-data.model";
import { Occasion } from "../bootstrap/occasion.model";
import { SideItem } from "../bootstrap/side-item.model";
import { SlideItem } from "../bootstrap/slide-item.model";
import { Config } from "./config.model";
import { ContactInfo } from "../contact-info.model";
import { Counter } from "../counter.model";
import { FriendItem } from "../friend-item.model";
import { GroupItem } from "../group-item.model";
import { HadisItem } from "../hadis-item.model";
import { JokeItem } from "../joke-item.model";
import { LeagueTeam } from "../league-team.model";
import { LibGroup } from "../lib-group.model";
import { MashahirItem } from "../mashahir-item.model";
import { ExternalNewsItem } from "../news/external-news-item.model";
import { NewsItem } from "../news/news-item.model";
import { PicItem } from "../pic-item.model";
import { PoemItem } from "../poem-item.model";
import { PrayInfo } from "../pray-info.model";
import { QuotationItem } from "../quotation-item.model";
import { SocialLinks } from "../social-links.model";
import { VerboseItem } from "../verbose-item.model";
import { VoteItem } from "../vote-item.model";
import { Weather } from "../weather.model";
import { RegisterationData } from '../bootstrap/registeration-data.model';

export class SessionData {
    app: boolean = false;
    appFirstpage: boolean = false;
    appItems: Array<string> = [];
    notifications: UserNotifications = new UserNotifications(); 
    htm: string = "";
    loaded: boolean = false;
    counter: Counter = new Counter();
    weather: Weather = new Weather();
    ip: string = "";
    ayeh: Ayeh = new Ayeh();
    pageorder: Array<string> = [];
    toporder: Array<string> = [];
    firstroworder: Array<string> = [];
    lastroworder: Array<string> = [];
    bottomorder: Array<string> = [];
    bdates: Array<BirthDate> = [];
    contactInfo: ContactInfo = new ContactInfo();
    calendarItems: Array<string> = [];
    advs: Array<AdvItem> = [];
    friends: Array<FriendItem> = [];
    hadis: HadisItem = new HadisItem();
    mashahir: MashahirItem = new MashahirItem();
    joke: JokeItem = new JokeItem();
    teams: Array<LeagueTeam> = [];
    pray: PrayInfo = new PrayInfo();
    verbose: VerboseItem = new VerboseItem();
    quotation: QuotationItem = new QuotationItem();
    successQuotation: QuotationItem = new QuotationItem();
    groups: Array<GroupItem> = [];
    cgroups: Array<GroupItem> = [];
    rgroups: Array<GroupItem> = [];
    socialLinks: SocialLinks = new SocialLinks();
    config: Config = new Config();
    occasions: Array<Occasion> = [];
    islides: Array<SlideItem> = [];
    dimages: Array<SlideItem> = [];
    hslides: Array<string> = [];
    vote: VoteItem = new VoteItem();
    molaviPoem: PoemItem = new PoemItem();
    sadiPoem: PoemItem = new PoemItem();
    hafezPoem: PoemItem = new PoemItem();
    itNews: Array<ExternalNewsItem> = [];
    foodNews: Array<ExternalNewsItem> = [];
    artNews: Array<ExternalNewsItem> = [];
    sresearchNews: Array<ExternalNewsItem> = [];
    tebyaanKidNews: Array<ExternalNewsItem> = [];
    sanjeshNews: Array<ExternalNewsItem> = [];
    healthNews: Array<ExternalNewsItem> = [];
    sportNews: Array<ExternalNewsItem> = [];
    quranNews: Array<ExternalNewsItem> = [];
    eduNews: Array<ExternalNewsItem> = [];
    headlines: number = 0;
    fpnews: Array<NewsItem> = [];
    fppics: Array<PicItem> = [];
    fpalbums: any = {};
    albums: Array<any> = [];
    litems: Array<SideItem> = [];
    ritems: Array<SideItem> = [];
    date: any;
    detaildate: string = "";
    menuRedirect: string = "";
    menus: Array<MenuItemData> = [];
    theme: number = 0;
    ftitle: string = "";
    title: string = "";
    libGroups: Array<LibGroup> = [];
    dailynotes: Array<string> = [];
    managernotes: string = "";
    sregdata: RegisterationData = new RegisterationData();
    jappdata: RegisterationData = new RegisterationData();
    food: any;

    constructor() {
        this.food = {
            loaded: false,
            credit: 0,
            reserve: {},
            purchasedFood: []
        }
    }

    removeFromRows(item: string) {
        if (this.toporder.indexOf(item) >= 0) {
            this.toporder = this.toporder.splice(this.toporder.indexOf(item), 1);
        } else if (this.firstroworder.indexOf(item) >= 0) {
            this.firstroworder = this.firstroworder.splice(this.firstroworder.indexOf(item), 1);
        } else if (this.lastroworder.indexOf(item) >= 0) {
            this.lastroworder = this.lastroworder.splice(this.lastroworder.indexOf(item), 1);
        } else if (this.bottomorder.indexOf(item) >= 0) {
            this.bottomorder = this.bottomorder.splice(this.bottomorder.indexOf(item), 1);
        }
    }
    
}

