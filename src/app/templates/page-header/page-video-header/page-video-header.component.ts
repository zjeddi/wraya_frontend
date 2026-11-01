import { Component, Input } from '@angular/core';

@Component({
  selector: 'page-video-header',
  imports: [],
  templateUrl: './page-video-header.component.html',
  styleUrl: './page-video-header.component.css'
})
export class PageVideoHeaderComponent {
  @Input() src: string = "";
}
