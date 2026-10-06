import { Component } from '@angular/core';
import { IconsModule } from '../../../templates/icons/icons.module';
import {Location} from '@angular/common';

@Component({
  selector: 'app-bak-bar',
  imports: [IconsModule],
  templateUrl: './bak-bar.component.html',
  styleUrl: './bak-bar.component.css'
})
export class BakBarComponent {

  constructor(private location: Location) {} 

  goBack() {
    this.location.back();
  }
}
