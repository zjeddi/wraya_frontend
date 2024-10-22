export class CalenderResponseDay {
    i: string = "";
    t: string = "";
    c: string = "";

    public get color(): string {
        return (this.i.indexOf("0") >= 0) ? "#FF0000" : "none";
    }

    public get style(): string {
        return (this.i.indexOf("S") >= 0) ? "font-weight:bold;font-size:larger" : "";
    }
}
