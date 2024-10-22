import { MetaTag } from "./meta-tag.model";

export class PageContact {
    description: string = "";
    keywords: string = "";
    googleMapKey: string = "";
    googleVerify: string = "";
    googleAnalytics: string = "";
    phone: string = "";
    faddress: string = "";
    eaddress: string = "";
    zip: string = "";
    fax: string = "";
    sms: string = "";
    email: string = "";
    longitude: string = "";
    latitude: string = "";
    meta: string = "";
    css: string = "";
    icon: string = "";
    music: string = "";
    counter: string = "";
    comment: string = "";
    telegram: string = "";
    gap: string = "";
    igap: string = "";
    instagram: string = "";
    aparat: string = "";
    baleh: string = "";
    eitaa: string = "";
    soroush: string = "";
    rubika: string = "";

    public get address(): string {
        return this.faddress;
    }
}
