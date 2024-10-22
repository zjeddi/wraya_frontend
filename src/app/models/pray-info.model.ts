export class PrayInfo {
    azansobh: string = "";
    tolou: string = "";
    azanzohr: string = "";
    ghoroob: string = "";
    azanmaghreb: string = "";
    nimeshab: string = "";

    public get visible(): boolean {
      return (this.azansobh !== "");
    }
}
