import { Component, Input } from '@angular/core';
import { ContactInfo } from '../../../models/contact-info.model';
import { IconsModule } from '../../icons/icons.module';

@Component({
    selector: 'contact-info',
    imports: [
      IconsModule
    ],
    templateUrl: './contact-info.component.html',
    styleUrl: './contact-info.component.css'
})
export class ContactInfoComponent {

  @Input() contactInfo: ContactInfo = new ContactInfo();
}
