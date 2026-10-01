import { Component, Input } from '@angular/core';
import { AdvItem } from '../../models/adv-item.model';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'adv-box',
    imports: [
      RouterLink
    ],
    templateUrl: './adv-box.component.html',
    styleUrl: './adv-box.component.css'
})
export class AdvBoxComponent {
  @Input() items: Array<AdvItem> = [];
}
