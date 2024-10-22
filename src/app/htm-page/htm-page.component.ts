import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-htm-page',
  standalone: true,
  imports: [],
  templateUrl: './htm-page.component.html',
  styles: ``
})
export class HtmPageComponent {
  @Input() context: string = "";
}
