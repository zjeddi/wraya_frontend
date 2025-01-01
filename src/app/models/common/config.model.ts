export class Config {
    id: number = 0;
    sid: number =0;
    tprefix: string = "";
    title: string = "";
    url: string = "";
    schoolurl: string = "";
    stype: string = "";
    complextype: string = "";
    gender: string = "";
    usertitle: string = "";
    courses: Array<string> = [];
    semesters: Array<any> = [];
    finance: any = {};
    food: any = {};
    menu: number = 0;
    smenu: number = 0;
  
    public get school(): boolean {
        return (this.stype === "G" || this.stype === "H");
    }

    public get highschool(): boolean {
        return (this.stype === "H");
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
