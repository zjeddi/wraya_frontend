import { Component, Input } from '@angular/core';
import { QuotationItem } from '../../models/quotation-item.model';

@Component({
    selector: 'app-quotation-box',
    imports: [],
    templateUrl: './quotation-box.component.html',
    styleUrl: './quotation-box.component.less'
})
export class QuotationBoxComponent {
  constructor() { }

  @Input() quotation: QuotationItem = new QuotationItem();
}
