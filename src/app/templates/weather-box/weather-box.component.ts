import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Weather } from '../../models/weather.model';
import { ConstantService } from '../../services/constant.service';

@Component({
  selector: 'app-weather-box',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './weather-box.component.html',
  styles: `app-weather-box { display: block }`
})
export class WeatherBoxComponent {
  constructor(private constantService: ConstantService) { }

  @Input() weather: Weather = new Weather();

  ngOnInit() {  
    if (this.weather.icon !== "") {
      this.weather.icon = this.constantService.urls.openWeatherMapUri + this.weather.icon + ".png";
  }
}
}