import { Component, Input } from '@angular/core';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'group-new-items',
    imports: [
      NgbModule, 
      RouterLink
    ],
    templateUrl: './group-new-items.component.html',
    styleUrl: './group-new-items.component.css'
})
export class GroupNewItemsComponent {
  @Input() info: Array<any> = [];
}
