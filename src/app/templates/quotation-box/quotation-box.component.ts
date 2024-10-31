import { Component, Input } from '@angular/core';
import { QuotationItem } from '../../models/quotation-item.model';

@Component({
  selector: 'app-quotation-box',
  standalone: true,
  imports: [],
  templateUrl: './quotation-box.component.html',
  styles: ``
})
export class QuotationBoxComponent {
  constructor() { }

  @Input() quotation: QuotationItem = new QuotationItem();
}
