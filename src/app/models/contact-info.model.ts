export class ContactInfo {
    faddress: string = "";
    zip: string = "";
    sms: string = "";
    phone: string = "";
    fax: string = "";
    comment: string = "";
    longitude: string = "";
    latitude: string = "";

    public get mainPhone(): string {
      return this.phone.split(',')[0];
    }

    public get visible(): boolean {
      return (this.faddress !== "" || this.zip !== "" || this.phone !== "" || this.fax !== "" || this.sms !== "");
    }
}
