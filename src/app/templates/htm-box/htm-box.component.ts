import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-htm-box',
  standalone: true,
  imports: [],
  templateUrl: './htm-box.component.html',
  styles: ``
})
export class HtmBoxComponent {
  @Input() context: string = "";
}
