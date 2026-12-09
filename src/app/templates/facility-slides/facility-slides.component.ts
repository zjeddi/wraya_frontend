import { Component, CUSTOM_ELEMENTS_SCHEMA, Input, ElementRef, ViewChild, AfterViewInit, OnChanges } from '@angular/core';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { SessionService } from '../../services/session.service';
import { register } from 'swiper/element/bundle';

register();

@Component({
    selector: 'facility-slides',
    imports: [
      NgbModule
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    templateUrl: './facility-slides.component.html',
    styleUrl: './facility-slides.component.css'
})
export class FacilitySlidesComponent implements OnChanges, AfterViewInit{
  @Input() info: any[] = [];
  @Input() multislide: number = 0;
  sliderRatio: number = 2;
  @ViewChild('swiperEl') swiperEl!: ElementRef;
  interval: number = 4000;

  constructor(private sessionService: SessionService) { }

  ngOnChanges() {
    this.interval = this.sessionService.data.config.slideInterval;
    this.sliderRatio = this.sessionService.data.config.sliderRatio
    let ftitle = this.sessionService.data.config.imgalt;
    for (let i = 0; i < this.info.length; i++) {
      if (this.info[i].title) {
        this.info[i].alt = ftitle + " --- " + this.info[i].title; 
      } else {
        this.info[i].alt = ftitle; 
      }
    }
  }

  ngAfterViewInit() {
    const params = {
      effect: 'coverflow',
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: 'auto',
      coverflowEffect: {
        rotate: 30,
        stretch: 0,
        depth: 120,
        modifier: 1,
        slideShadows: true,
      },
      autoplay: { delay: this.interval, disableOnInteraction: false },
      loop: true,
      pagination: { clickable: true },
      navigation: true,
    };
    Object.assign(this.swiperEl.nativeElement, params);
    this.swiperEl.nativeElement.initialize();
  }
}
