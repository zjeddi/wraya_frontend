import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { SlideItem } from '../../models/bootstrap/slide-item.model';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-facility-slides',
  standalone: true,
  imports: [CommonModule, NgbModule],
  templateUrl: './facility-slides.component.html',
  styleUrl: './facility-slides.component.less'
})
export class FacilitySlidesComponent {
  @Input() info: Array<SlideItem> = [];
  @Input() multislide: number = 0;
}
