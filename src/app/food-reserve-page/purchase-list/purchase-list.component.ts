import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-purchase-list',
  imports: [CommonModule],
  templateUrl: './purchase-list.component.html',
  styleUrl: './purchase-list.component.less'
})
export class PurchaseListComponent {
  activeModal = inject(NgbActiveModal);
  @Input() purchasedFood: Array<any> = [];
}
