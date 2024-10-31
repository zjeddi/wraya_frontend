import { Component, Input } from '@angular/core';
import { VerboseItem } from '../../models/verbose-item.model';

@Component({
  selector: 'app-verbose-box',
  standalone: true,
  imports: [],
  templateUrl: './verbose-box.component.html',
  styles: ``
})
export class VerboseBoxComponent {
  constructor() { }

  @Input() verbose: VerboseItem = new VerboseItem();
}
