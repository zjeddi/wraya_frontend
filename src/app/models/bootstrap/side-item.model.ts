import { BirthDate } from "../birth-date.model";
import { Counter } from "../counter.model";
import { FriendItem } from "../friend-item.model";
import { GroupItem } from "../group-item.model";
import { HadisItem } from "../hadis-item.model";
import { JokeItem } from "../joke-item.model";
import { LeagueTeam } from "../league-team.model";
import { PoemItem } from "../poem-item.model";
import { PrayInfo } from "../pray-info.model";
import { QuotationItem } from "../quotation-item.model";
import { VerboseItem } from "../verbose-item.model";
import { Weather } from "../weather.model";
import { VoteItem } from "../vote-item.model";
import { ExternalNewsItem } from "../news/external-news-item.model";
import { AdvItem } from '../adv-item.model';
import { MashahirItem } from '../mashahir-item.model';

export class SideItem {
    visible: boolean = false;
    img: string = "";
    class: string = "";

    icon: string = "";
    type: string = "";
    title: string = "";
    content: string = "";

    advs: Array<AdvItem> = [];
    friends: Array<FriendItem> = [];
    mashahir: MashahirItem = new MashahirItem();
    vote: VoteItem = new VoteItem();
    groups: Array<GroupItem> = [];
    cgroups: Array<GroupItem> = [];
    rgroups: Array<GroupItem> = [];
    pray: PrayInfo = new PrayInfo();
    weather: Weather = new Weather();
    bdates: Array<BirthDate> = [];
    dateItems: Array<string> = [];
    counter: Counter = new Counter();
    joke: JokeItem = new JokeItem();
    quotation: QuotationItem = new QuotationItem();
    successQuotation: QuotationItem = new QuotationItem();
    verbose: VerboseItem = new VerboseItem();
    hadis: HadisItem = new HadisItem();
    teams: Array<LeagueTeam> = [];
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
}