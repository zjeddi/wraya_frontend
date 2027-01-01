import { SessionService } from '../../services/session.service';
import { Component, Input } from '@angular/core';
import { FacilitySlidesComponent } from "../facility-slides/facility-slides.component";
import { OccasionItemsComponent } from "../occasion-items/occasion-items.component";
import { SchoolCounterComponent } from "../school-counter/school-counter.component";
@Component({
    selector: 'row-items',
    templateUrl: './row-items.component.html',
    styleUrl: './row-items.component.css',
    imports: [
      FacilitySlidesComponent,
      OccasionItemsComponent,
      SchoolCounterComponent,
  ]
})
export class RowItemsComponent {
  @Input() className: string = "";
  @Input() pageItems: Array<string> = [];
  occasions: Array<any> = [];
  islides: Array<any> = [];
  schoolcounters: any = {};

  constructor(private sessionService: SessionService) { }

  async ngOnInit() {
    this.occasions = this.sessionService.data.occasions;
    this.islides = this.sessionService.data.config.islides;
    this.schoolcounters = this.sessionService.data.config.schoolcounters;
  }
}