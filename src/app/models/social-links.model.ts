export class SocialLinks {
    soroush: string = "";
    eitaa: string = "";
    baleh: string = "";
    gap: string = "";
    igap: string = "";
    rubika: string = "";
    aparat: string = "";
    telegram: string = "";
    instagram: string = "";
    phone: string = "";
    enamad: any = {id: "", code: ""};

    public get soroushLink(): string {
      return "https://splus.ir/" + this.soroush;
    }
 
    public get eitaaLink(): string {
      return "https://eitaa.com/" + this.soroush;
    }
 
    public get balehLink(): string {
      return "https://ble.ir/" + this.soroush;
    }
 
    public get gapLink(): string {
      return "https://gap.im/" + this.soroush;
    }
 
    public get igapLink(): string {
      return "https://profile.igap.net/join/" + this.soroush;
    }
 
    public get rubikaLink(): string {
      return "https://mychannels.ir/rubika/" + this.soroush;
    }
 
    public get aparatLink(): string {
      return "https://aparat.com/" + this.soroush;
    }
 
    public get telegramLink(): string {
      return "https://telegram.me/" + this.soroush;
    }
 
    public get instagramLink(): string {
      return "https://instagram.com/" + this.soroush;
    }
  
    public get phoneLink(): string {
      let mainPhone: string = this.phone.split(',')[0];
      return "tel:" + mainPhone;
    }

    public get enamadLink(): any {
      let str = this.enamad;
      if (str !== "") {
          return { id: str.split('_')[0], code: str.split('_')[1] };
      } else {
          return { id: "", code: "" };
      }

    }

    public get totalItems(): number {
      let ret: number = 1;
      if (this.soroush) ret++;
      if (this.eitaa) ret++;
      if (this.baleh) ret++;
      if (this.gap) ret++;
      if (this.igap) ret++;
      if (this.rubika) ret++;
      if (this.aparat) ret++;
      if (this.telegram) ret++;
      if (this.instagram) ret++;
      if (this.enamad.id) ret++;

      return ret;
    }
}
