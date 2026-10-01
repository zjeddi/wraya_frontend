import { CommonModule } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'purchase-list',
  imports: [
    CommonModule
  ],
  templateUrl: './purchase-list.component.html',
  styleUrl: './purchase-list.component.css'
})
export class PurchaseListComponent {
  activeModal = inject(NgbActiveModal);
  @Input() purchasedFood: Array<any> = [];
}
