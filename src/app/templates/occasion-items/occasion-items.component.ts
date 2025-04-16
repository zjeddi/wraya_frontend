import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Occasion } from '../../models/bootstrap/occasion.model';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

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
}
