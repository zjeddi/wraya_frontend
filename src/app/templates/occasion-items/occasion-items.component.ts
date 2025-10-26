import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Occasion } from '../../models/bootstrap/occasion.model';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { SessionService } from '../../services/session.service';

@Component({
    selector: 'app-occasion-items',
    imports: [CommonModule, NgbModule],
    templateUrl: './occasion-items.component.html',
    styleUrl: './occasion-items.component.less'
})
export class OccasionItemsComponent {
  @Input() info: Array<Occasion> = [];
  @Input() showtitle: boolean = false;
  @Input() multislide: number = 0;
  interval: number = 3000;

  constructor(private sessionService: SessionService) { }

  ngOnChanges() {
    this.interval = this.sessionService.data.config.slideInterval;
    let ftitle = this.sessionService.data.config.imgalt;
    for (let i = 0; i < this.info.length; i++) {
      let otitle = ftitle + " --- " + this.info[i].title;
      for (let j = 0; j < this.info[i].pics.length; j++) {
        if (this.info[i].pics[j].title) {
          this.info[i].pics[j].alt = otitle + " --- " + this.info[i].pics[j].title; 
        } else {
          this.info[i].pics[j].alt = otitle; 
        }
      }
    }
  }
}
