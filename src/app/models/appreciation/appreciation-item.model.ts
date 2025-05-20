import { AppreciationComment } from "../appreciation-comment.model";

export class AppreciationItem {
    person: string = "";
    title: string = "";
    context: string = "";
    image: string = "";
    comments: Array<AppreciationComment> = [];
    activecomment: boolean = false;
}
