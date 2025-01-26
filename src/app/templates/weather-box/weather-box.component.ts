import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Weather } from '../../models/weather.model';
import { ConstantService } from '../../services/constant.service';

@Component({
    selector: 'app-weather-box',
    imports: [CommonModule],
    templateUrl: './weather-box.component.html',
    styleUrl: './weather-box.component.less'
})
export class WeatherBoxComponent {
  constructor(private constantService: ConstantService) { }

  @Input() weather: Weather = new Weather();

  ngOnInit() {  
    if (this.weather.icon) {
      if (!this.weather.icon.startsWith(this.constantService.urls.openWeatherMapUri)) {
        this.weather.icon = this.constantService.urls.openWeatherMapUri + this.weather.icon + ".png";
      }
    }
  }
}