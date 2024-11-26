import { Component, Input } from '@angular/core';
import { PrayInfo } from '../../models/pray-info.model';

@Component({
    selector: 'app-pray-box',
    imports: [],
    templateUrl: './pray-box.component.html',
    styles: `app-pray-box { display: block }`
})
export class PrayBoxComponent {
  constructor() { }

  @Input() pray: PrayInfo = new PrayInfo();
}
