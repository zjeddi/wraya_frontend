export class NewsItem {
    id: string = "";
    title: string = "";
    date: string = "";
    img: string = "";
    abstract: string = "";
    writeTime: number = 0;

    public get link(): string {
        return "/content/" + this.id;
    }
}
