import { Component, inject, Input } from '@angular/core';
import { SafeUrl } from '@angular/platform-browser';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-alert-url',
  standalone: true,
  imports: [],
  templateUrl: './alert-url.component.html',
  styles: ``
})
export class AlertUrlComponent{
  activeModal = inject(NgbActiveModal);
  @Input() url!: SafeUrl;
  @Input() title!: string;
}
