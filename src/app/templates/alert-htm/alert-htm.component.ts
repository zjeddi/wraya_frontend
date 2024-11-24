import { Component, inject, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { HtmBoxComponent } from "../htm-box/htm-box.component";

@Component({
  selector: 'app-alert-htm',
  standalone: true,
  imports: [HtmBoxComponent],
  templateUrl: './alert-htm.component.html',
  styles: ``
})
export class AlertHtmComponent {
  activeModal = inject(NgbActiveModal);
  @Input() htm!: string;
  @Input() title!: string;
}
