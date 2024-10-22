export class Weather {
    public temp: number = 0;
    public humidity: number = 0;
    public maxTemp: number = 0;
    public minTemp: number = 0;
    public icon: string = "";

    public get visible(): boolean {
        return (this.temp !== 0 || this.humidity !== 0 || this.maxTemp !== 0 || this.minTemp !== 0);
    }

  }
