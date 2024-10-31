import { bootstrapApplication } from '@angular/platform-browser';
import { Component, inject, Input } from '@angular/core';
import { IconsModule } from '../icons/icons.module'
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-alert-box',
  standalone: true,
  imports: [IconsModule],
  templateUrl: './alert-box.component.html',
  styles: `bi { width: 40px; height: 40px; display: inline-block }`
})
export class AlertBoxComponent {
  activeModal = inject(NgbActiveModal);
  @Input() confirm!: boolean;
  @Input() type!: string;
  @Input() message!: string;
}
