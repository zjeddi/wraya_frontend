export class Counter {
    public today: number = 0;
    public yesterday: number = 0;
    public week: number = 0;
    public month: number = 0;
    public lastmonth: number = 0;
    public year: number = 0;
    public total: number = 0;
  
    public get visible(): boolean {
      return ((this.today + this.yesterday + this.week + this.month + this.lastmonth + this.year + this.total) > 0);
  }
}
