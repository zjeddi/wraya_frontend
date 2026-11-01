import { UserNotifications } from './user-notifications.model';
import { AdvItem } from "../adv-item.model";
import { Ayeh } from "../ayeh.model";
import { BirthDate } from "../birth-date.model";
import { Occasion } from "../bootstrap/occasion.model";
import { Config } from "./config.model";
import { Counter } from "../counter.model";
import { FriendItem } from "../friend-item.model";
import { GroupItem } from "../group-item.model";
import { HadisItem } from "../hadis-item.model";
import { JokeItem } from "../joke-item.model";
import { LeagueTeam } from "../league-team.model";
import { LibGroup } from "../lib-group.model";
import { MashahirItem } from "../mashahir-item.model";
import { ExternalNewsItem } from "../news/external-news-item.model";
import { NewsMetaItem } from "../news/news-meta-item.model";
import { PicItem } from "../pic-item.model";
import { PrayInfo } from "../pray-info.model";
import { QuotationItem } from "../quotation-item.model";
import { SocialLinks } from "../social-links.model";
import { VerboseItem } from "../verbose-item.model";
import { VoteItem } from "../vote-item.model";
import { Weather } from "../weather.model";
import { RegisterationData } from '../bootstrap/registeration-data.model';
import { AppreciationItems } from '../appreciation/appreciation-items.model';
import { TempData } from './temp-data.model';
import { TempDataTypes } from '../enums/temp-data-types';
import { ChannelItem } from '../channel-item.model';

export class SessionData {
    tempData: TempData = new TempData();
    homepage: boolean = true;
    config: Config = new Config();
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
    leftorder: Array<string> = [];
    rightorder: Array<string> = [];
    pageorder: Array<string> = [];
    toporder: Array<string> = [];
    firstroworder: Array<string> = [];
    lastroworder: Array<string> = [];
    bottomorder: Array<string> = [];
    bdates: Array<BirthDate> = [];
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
    channels: Array<ChannelItem> = [];
    socialLinks: SocialLinks = new SocialLinks();
    occasions: Array<Occasion> = [];
    vote: VoteItem = new VoteItem();
    itNews: Array<ExternalNewsItem> = [];
    foodNews: Array<ExternalNewsItem> = [];
    artNews: Array<ExternalNewsItem> = [];
    sresearchNews: Array<ExternalNewsItem> = [];
    kidNews: Array<ExternalNewsItem> = [];
    sanjeshNews: Array<ExternalNewsItem> = [];
    healthNews: Array<ExternalNewsItem> = [];
    sportNews: Array<ExternalNewsItem> = [];
    quranNews: Array<ExternalNewsItem> = [];
    eduNews: Array<ExternalNewsItem> = [];
    fpnews: Array<NewsMetaItem> = [];
    fppics: Array<PicItem> = [];
    fpalbums: any = {};
    albums: Array<any> = [];
    date: any;
    detaildate: string = "";
    menuRedirect: string = "";
    libGroups: Array<LibGroup> = [];
    sregdata: RegisterationData = new RegisterationData();
    jappdata: RegisterationData = new RegisterationData();
    food: any;
    appreciations: AppreciationItems = new AppreciationItems();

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

    constructor() {
        this.food = {
            loaded: false,
            credit: 0,
            reserve: {},
            purchasedFood: []
        }
    }

    deleteTempData(item: string) {
        if (item === TempDataTypes.TRANSACTIONS) {
            this.tempData.transactions = "";
        }
    }

    getTempData(item: string) {
        if (item === TempDataTypes.TRANSACTIONS) {
            return this.tempData.transactions;
        }
        return "";
    }

    setTempData(item: string, val: string) {
        if (item === TempDataTypes.TRANSACTIONS) {
            this.tempData.transactions = val;
        }
    }
}
