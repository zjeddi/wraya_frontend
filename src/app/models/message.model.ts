import { SafeHtml } from "@angular/platform-browser";

export class Message {
    id: number = 0;
    class: string = "";
    sender: string = "";
    date: string = "";
    content: string = "";
    deletable: boolean = false;
    hidden: boolean = false;
    expanded: boolean = false;
}
