import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ContactInfo } from '../../models/contact-info.model';

@Component({
  selector: 'app-contact-info',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact-info.component.html',
  styles: `app-contact-info { display: block }`
})
export class ContactInfoComponent {

  @Input() contactInfo: ContactInfo = new ContactInfo();
}
