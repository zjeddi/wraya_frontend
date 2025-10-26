import { SessionService } from './../../services/session.service';
import { Component, Input, OnChanges } from '@angular/core';
import { GalleryModule, GalleryItem, ImageItem } from 'ng-gallery';
import { PicItem } from '../../models/pic-item.model';
import { UtilService } from '../../services/util.service';

@Component({
  selector: 'app-pic-slider-box',
  imports: [GalleryModule],
  templateUrl: './pic-slider-box.component.html',
  styleUrl: './pic-slider-box.component.less'
})
export class PicSliderBoxComponent implements OnChanges {
  @Input() tp: string = "";
  @Input() pics: Array<PicItem> = [];
  images!: GalleryItem[];
  autoHeight: boolean = false;
  imagesize!: "cover"|"contain";
  interval: number = 3000;

  constructor(private utilService: UtilService,
    private sessionService: SessionService
  ) {  }

  ngOnChanges() {
    this.interval = this.sessionService.data.config.slideInterval;
    let ftitle = this.sessionService.data.config.imgalt;
    this.autoHeight = this.sessionService.data.config.sameSizeImages;
    this.imagesize = this.autoHeight ? "cover" : "contain";
    this.images = [];
    for (let i = 0; i < this.pics.length; i++) {
      let img = this.utilService.getFilePath("../T/" + this.tp + "/Album/" + this.pics[i].album + "/" + this.pics[i].img);
      let simg = this.utilService.getFilePath("../T/" + this.tp + "/Album/" + this.pics[i].album + "/" + this.pics[i].simg);
      this.images.push(new ImageItem({ src: img, thumb: simg, alt: ftitle + " : جديدترين عکس " + (i + 1) }));      
    }
  }
}
