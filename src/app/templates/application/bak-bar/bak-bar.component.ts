import { Component } from '@angular/core';
import { IconsModule } from '../../icons/icons.module';
import {Location} from '@angular/common';

@Component({
  selector: 'app-bak-bar',
  imports: [IconsModule],
  templateUrl: './bak-bar.component.html',
  styleUrl: './bak-bar.component.less'
})
export class BakBarComponent {

  constructor(private location: Location) {} 

  goBack() {
    this.location.back();
  }
}
