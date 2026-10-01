import { Component, Input } from '@angular/core';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'groups-news',
    imports: [
      NgbModule, 
      RouterLink
    ],
    templateUrl: './groups-news.component.html',
    styleUrl: './groups-news.component.css'
})
export class GroupsNewsComponent {
  @Input() info: Array<any> = [];
}
