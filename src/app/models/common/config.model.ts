export class Config {
    id: number = 0;
    sid: number =0;
    tprefix: string = "";
    schoolname: string = "";
    url: string = "";
    schoolurl: string = "";
    stype: string = "";
    complextype: string = "";
    gender: string = "";
    usertitle: string = "";
    courses: Array<string> = [];
    semesters: Array<string> = [];
    terminalInfos: any = {};
    foodSetting: any = {};
  
    public get school(): boolean {
        return (this.stype === "G" || this.stype === "H");
    }

    public get highschool(): boolean {
        return (this.stype === "H");
    }
}
