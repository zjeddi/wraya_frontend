export class AppreciationItems {
    public items: Array<AppreciationItems> = [];
    public visible: boolean = true;

    public get display(): boolean {
        return (this.visible && (this.items.length > 0));
    }

}
