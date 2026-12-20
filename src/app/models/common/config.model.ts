import { JobApplicationFormSetting } from "../application/job-application-form-setting";
import { MapLinks } from "../bootstrap/maplink/map-links.model";
import { MenuItemData } from "../bootstrap/menu/menu-item-data.model";
import { SlideItem } from "../bootstrap/slide-item.model";
import { ContactInfo } from "../contact-info.model";

export class Config {
    id: number = 0;
    sid: number =0;
    tp: string = "";
    eduid: string = "";
    ftitle: string = "";
    shortTitle: string = "";
    headlines: number = 0;
    schoolname: string = "";
    url: string = "";
    type: string = "";
    schooltype: string = "";
    gender: boolean = false;
    showInstagram: boolean = false;
    setReportView: boolean = false;
    teacherSiteActive: boolean = false;
    usertitle: string = "";
    logintitle: string = "";
    linkstitle: string = "";
    menutitle: string = "";
    egroup: string = "";
    menu: number = 0;
    regmenu: number = 0;
    regitems: any;
    jappmenu: number = 0;
    jappitems: JobApplicationFormSetting = new JobApplicationFormSetting();
    repcardmenu: number = 0;
    menus: Array<MenuItemData> = [];
    prtitles: Array<string> = [];
    theme: number = 0;
    appreciationTheme: number = 0;
    managernotes: Array<string> = [];
    slogan: string = "";
    bdatemessage: string = "";
    redirecturl: string = "";
    smsactive: boolean = false;
    schoolcounters: any;
    foodsetting: any;
    terminalinfos: any;
    hideHomeLink: boolean = false;
    hideNewsLink: boolean = false;
    hideDGrading: boolean = false;
    showMournLine: boolean = false;
    hideHeader: boolean = false;
    headerType: string = "";
    kidaActive: boolean = false;
    kavoshkadeActive: boolean = false;
    contact: ContactInfo = new ContactInfo();
    pagestructure: Array<any> = [];
    islides: Array<SlideItem> = [];
    dimages: Array<SlideItem> = [];
    sliderRatio: number = 2;
    slideInterval: number = 3;
    maplinks: MapLinks = new MapLinks();
    drtitles: string[] = [];

    schoolurl: string = "";
    semesters: Array<any> = [];
    courses: Array<string> = [];
    finance: any;
    food: any;
    
    public get school(): boolean {
        return (this.schooltype === "G" || this.schooltype === "H");
    }

    public get highschool(): boolean {
        return (this.schooltype === "H");
    }

    public get imgalt(): string {
        return "رايامدرسه, " + this.ftitle;
    }

    constructor() {
        this.finance = {
            terminalInfos: {}
        }
        this.food = {
            foodSetting: {}
        }
    }
}
