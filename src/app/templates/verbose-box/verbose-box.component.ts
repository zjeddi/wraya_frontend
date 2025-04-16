import { Component, Input } from '@angular/core';
import { VerboseItem } from '../../models/verbose-item.model';

@Component({
    selector: 'app-verbose-box',
    imports: [],
    templateUrl: './verbose-box.component.html',
    styleUrl: './verbose-box.component.less'
})
export class VerboseBoxComponent {
  constructor() { }

  @Input() verbose: VerboseItem = new VerboseItem();
}
