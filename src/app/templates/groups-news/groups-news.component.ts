import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-groups-news',
    imports: [CommonModule, NgbModule, RouterLink],
    templateUrl: './groups-news.component.html',
    styleUrl: './groups-news.component.less'
})
export class GroupsNewsComponent {
  @Input() info: Array<any> = [];
}
