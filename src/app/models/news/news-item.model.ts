export class NewsItem {
    id: string = "";
    title: string = "";
    date: string = "";
    img: string = "";
    abstract: string = "";
    writeTime: number = 0;
    password: string = "";

    public get link(): string {
        return "/content/" + this.id;
    }

    public get tlink(): string {
        return "/tcontent/" + this.id;
    }
}
