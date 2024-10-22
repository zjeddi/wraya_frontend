export class GroupItem {
    id: number = 0;
    web: number = 0;
    icon: string = "";
    title: string = "";

    public get link(): string {
        return "Teacher.aspx?TID=" + this.id + "#/THome";
    }
  }
