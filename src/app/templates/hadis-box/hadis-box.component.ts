import { Component, Input } from '@angular/core';
import { HadisItem } from '../../models/hadis-item.model';

@Component({
    selector: 'app-hadis-box',
    templateUrl: './hadis-box.component.html',
    styleUrl: './hadis-box.component.css',
    imports: []
})
export class HadisBoxComponent {
  constructor() { }

  @Input() hadis: HadisItem = new HadisItem();
  @Input() icon: boolean = false;
}
