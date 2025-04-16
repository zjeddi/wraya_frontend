import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GalleryModule } from 'ng-gallery';
import { LightboxModule } from 'ng-gallery/lightbox';

@Component({
    selector: 'app-pictures-box',
    imports: [CommonModule, LightboxModule, GalleryModule],
    templateUrl: './pictures-box.component.html',
    styleUrl: './pictures-box.component.less'
})
export class PicturesBoxComponent {
  @Input() figures: Array<any> = [];
}
