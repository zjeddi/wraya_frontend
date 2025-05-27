import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GalleryModule } from 'ng-gallery';
import { LightboxModule } from 'ng-gallery/lightbox';
import { SessionService } from '../../services/session.service';

@Component({
    selector: 'app-pictures-box',
    imports: [CommonModule, LightboxModule, GalleryModule],
    templateUrl: './pictures-box.component.html',
    styleUrl: './pictures-box.component.less'
})
export class PicturesBoxComponent {
  @Input() figures: Array<any> = [];
  ftitle: string = "رايامدرسه";

  constructor(private sessionService: SessionService) {
    this.ftitle = this.sessionService.data.config.imgalt;
  }
}
