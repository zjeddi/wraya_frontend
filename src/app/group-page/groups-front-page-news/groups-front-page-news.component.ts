import { Component, Input } from '@angular/core';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'groups-fpnews',
    imports: [
      NgbModule, 
      RouterLink
    ],
    templateUrl: './groups-front-page-news.component.html',
    styleUrl: './groups-front-page-news.component.css'
})
export class GroupsFpnewsComponent {
  @Input() info: Array<any> = [];
}
