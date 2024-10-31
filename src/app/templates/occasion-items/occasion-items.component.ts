import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Occasion } from '../../models/bootstrap/occasion.model';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-occasion-items',
  standalone: true,
  imports: [CommonModule, NgbModule],
  templateUrl: './occasion-items.component.html',
  styles: `app-occasion { display: block }`
})
export class OccasionItemsComponent {
  @Input() info: Array<Occasion> = [];
  @Input() showtitle: boolean = false;
  @Input() multislide: number = 0;
}
