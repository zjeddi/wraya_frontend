export class StaffItem {
    id: string = "";
    title: string = "";
    name: string = "";
    family: string = "";
    comment: string = "";
    setting: number = 0;
    image: string = "";

    public get link(): string {
        return "Teacher.aspx?TID=" + this.id;
    }

    public showLink(): boolean {
        return (this.link !== "");
    }
}
