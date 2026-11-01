import { Component, Input } from '@angular/core';

@Component({
  selector: 'page-image-header',
  imports: [],
  templateUrl: './page-image-header.component.html',
  styleUrl: './page-image-header.component.css'
})
export class PageImageHeaderComponent {
  @Input() src: string = "";
}
