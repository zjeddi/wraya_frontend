import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ContactInfo } from '../../../models/contact-info.model';

@Component({
    selector: 'app-contact-info',
    imports: [CommonModule],
    templateUrl: './contact-info.component.html',
    styleUrl: './contact-info.component.less'
})
export class ContactInfoComponent {

  @Input() contactInfo: ContactInfo = new ContactInfo();
}
