import { Component, CUSTOM_ELEMENTS_SCHEMA, Input } from '@angular/core';
import { register } from 'swiper/element/bundle';

register();

@Component({
  selector: 'page-image-slides-header',
  imports: [],
  templateUrl: './page-image-slides-header.component.html',
  styleUrl: './page-image-slides-header.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class PageImageSlidesHeaderComponent {
  images: string[] = [];
  @Input() set src(value: string) {
    this.images = (value ?? '')
      .split('*')
      .map(s => s.trim())
      .filter(s => s.length > 0)
      .slice(0, 3);
  }
}