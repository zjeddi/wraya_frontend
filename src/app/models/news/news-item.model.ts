export class NewsItem {
    tid: string = "-";
    id: string = "";
    title: string = "";
    date: string = "";
    img: string = "";
    abstract: string = "";
    writeTime: number = 0;
    password: string = "";
    state: string = "inactive";

    public get link(): string {
        if (this.tid) {
            if (this.tid.length > 2) {
                return "/group/content/" + this.tid + "/" + this.id;
            }
        }
        return "/content/" + this.id;
    }
}
