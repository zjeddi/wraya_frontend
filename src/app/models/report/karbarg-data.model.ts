export class KarbargData {
    date: string = "";
    day: string = "";
    dayNum: number = 0;
    writeTime: number = 0;
    file: string = "";
    all: string = "";

    public title(month: string): string {
        return (this.day + " " + this.dayNum + " " + month);
    }

    public link(wt: string, screenmode: string, setReportView: boolean): string {
        return "Ajax.aspx?Function=GetReportFile&wt=" + wt + "&screen=" + screenmode + "&setReportView=" + (setReportView ? "1" : "0") + "&RID=Karbarg___" + this.file + "___" + this.all;
    }    
}
