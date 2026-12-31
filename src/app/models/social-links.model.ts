export class SocialLinks {
    shad: string = "";
    soroush: string = "";
    eitaa: string = "";
    baleh: string = "";
    gap: string = "";
    igap: string = "";
    rubika: string = "";
    aparat: string = "";
    telegram: string = "";
    instagram: string = "";
    enamad: string = "";
    email: string = "";

    public get totalItems(): number {
      let ret: number = 0;
      if (this.shad) ret++;
      if (this.soroush) ret++;
      if (this.eitaa) ret++;
      if (this.baleh) ret++;
      if (this.gap) ret++;
      if (this.igap) ret++;
      if (this.rubika) ret++;
      if (this.aparat) ret++;
      if (this.telegram) ret++;
      if (this.instagram) ret++;
      if (this.enamad) ret++;
      if (this.email) ret++;

      return ret;
    }
}
