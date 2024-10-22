import { OccasionPic } from "./occasion-pic.model";

export class Occasion {
    title: string = "";
    width: number = 0;
    height: number = 0;
    setting: string = "";
    type: string = "";
    pics: Array<OccasionPic> = [];
}
