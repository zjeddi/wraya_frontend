export class PrincipalData {
    date: string = "";
    msg: string = "";
    lesson: string = "";
    type: number = 0;

    public get movajah(): string {
        return (this.type === 0) ? "غيرموجه " : "موجه ";
    }
}
