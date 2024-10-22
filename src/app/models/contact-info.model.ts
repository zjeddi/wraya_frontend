export class ContactInfo {
    faddress: string = "";
    eaddress: string = "";
    zip: string = "";
    sms: string = "";
    phone: string = "";
    fax: string = "";
    email: string = "";
    comment: string = "";
    longitude: string = "";
    latitude: string = "";

    public get mainPhone(): string {
      return this.phone.split(',')[0];
    }

    public get address(): string {
      return this.faddress;
    }

    public get hasGeoInfo(): boolean {
      return (this.longitude !== "");
    }

    public get visible(): boolean {
      return (this.faddress !== "" || this.zip !== "" || this.phone !== "" || this.fax !== "" || this.email !== "" || this.sms !== "");
    }
}
