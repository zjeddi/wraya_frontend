export class NewsItem {
    tid: string = "-";
    id: string = "";
    title: string = "";
    date: string = "";
    img: string = "";
    abstract: string = "";
    writeTime: number = 0;
    password: string = "";

    public get link(): string {
        return "/content/" + this.tid + "/" + this.id;
    }
}
