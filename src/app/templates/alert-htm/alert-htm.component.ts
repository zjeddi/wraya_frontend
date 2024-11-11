import { Component, inject, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-alert-htm',
  standalone: true,
  imports: [],
  templateUrl: './alert-htm.component.html',
  styles: ``
})
export class AlertHtmComponent {
  activeModal = inject(NgbActiveModal);
  @Input() htm!: string;
  @Input() title!: string;
}
