import { SecurityService } from './../../services/security.service';
import { SessionService } from './../../services/session.service';
import { Component, CUSTOM_ELEMENTS_SCHEMA, Input, ElementRef, ViewChild, AfterViewInit, OnChanges } from '@angular/core';
import { PicItem } from '../../models/pic-item.model';
import { register } from 'swiper/element/bundle';

register();

@Component({
  selector: 'app-pic-slider-box',
  imports: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './pic-slider-box.component.html',
  styleUrl: './pic-slider-box.component.css'
})
export class PicSliderBoxComponent implements OnChanges {
  @Input() tp: string = "";
  @Input() pics: Array<PicItem> = [];
  @ViewChild('mainSwiper') mainSwiperEl!: ElementRef;
  @ViewChild('thumbsSwiper') thumbsSwiperEl!: ElementRef;
  images!: Array<any>;
  autoHeight: boolean = false;
  imagesize!: "cover"|"contain";
  interval: number = 4000;

  constructor(private securityService: SecurityService,
    private sessionService: SessionService) {  }

  ngOnChanges() {
    this.interval = this.sessionService.data.config.slideInterval;
    let ftitle = this.sessionService.data.config.imgalt;
    this.autoHeight = this.sessionService.data.config.sameSizeImages;
    this.imagesize = this.autoHeight ? "cover" : "contain";
    this.images = [];
    for (let i = 0; i < this.pics.length; i++) {
      let img = this.sessionService.getStgPath(this.pics[i].album + "/" + this.pics[i].img, "album", "");
      let simg = this.sessionService.getStgPath(this.pics[i].album + "/" + this.pics[i].simg, "album", "");
      this.images.push({ src: img, thumb: simg, title: this.securityService.decode_b64(this.pics[i].title), alt: ftitle + " : جديدترين عکس " + (i + 1) });      
    }
  }

  ngAfterViewInit() {
const thumbsParams = {
  slidesPerView: 4,
  spaceBetween: 8,
  loop: true,
  watchSlidesProgress: true,
  breakpoints: {
    576: { slidesPerView: 5 }
  }
};
Object.assign(this.thumbsSwiperEl.nativeElement, thumbsParams);
this.thumbsSwiperEl.nativeElement.initialize();

const mainParams = {
  effect: 'fade',
  fadeEffect: { crossFade: true },
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  loop: true,
  thumbs: {
    swiper: this.thumbsSwiperEl.nativeElement.swiper,
  },
  navigation: true,
};
Object.assign(this.mainSwiperEl.nativeElement, mainParams);
this.mainSwiperEl.nativeElement.initialize();
  }
}
