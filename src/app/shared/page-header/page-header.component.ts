import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { PageVideoHeaderComponent } from "./page-video-header/page-video-header.component";
import { PageImageHeaderComponent } from "./page-image-header/page-image-header.component";
import { PageImageSlidesHeaderComponent } from "./page-image-slides-header/page-image-slides-header.component";

@Component({
  selector: 'page-header',
  imports: [
    PageVideoHeaderComponent,
    PageImageHeaderComponent,
    PageImageSlidesHeaderComponent
],
  templateUrl: './page-header.component.html',
  styleUrl: './page-header.component.css'
})
export class PageHeaderComponent implements OnChanges{
  @Input() headerType: string = "";
  src: string = "";

  ngOnChanges(changes: SimpleChanges) {
    if (changes['headerType']) {
      this.src = this.headerType.split('^')[1];
    }
  }
}
