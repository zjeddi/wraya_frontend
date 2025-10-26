import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { SlideItem } from '../../models/bootstrap/slide-item.model';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { SessionService } from '../../services/session.service';

@Component({
    selector: 'app-facility-slides',
    imports: [CommonModule, NgbModule],
    templateUrl: './facility-slides.component.html',
    styleUrl: './facility-slides.component.less'
})
export class FacilitySlidesComponent implements OnChanges{
  @Input() info: Array<SlideItem> = [];
  @Input() multislide: number = 0;
  interval: number = 3000;

  constructor(private sessionService: SessionService) { }

  ngOnChanges() {
    this.interval = this.sessionService.data.config.slideInterval;
    let ftitle = this.sessionService.data.config.imgalt;
    for (let i = 0; i < this.info.length; i++) {
      if (this.info[i].title) {
        this.info[i].alt = ftitle + " --- " + this.info[i].title; 
      } else {
        this.info[i].alt = ftitle; 
      }
    }
  }
}
