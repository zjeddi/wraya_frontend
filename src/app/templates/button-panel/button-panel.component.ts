import { Component, Input } from '@angular/core';
import { PageControl } from '../../models/common/page-control.model';
import { IconsModule } from '../icons/icons.module';

@Component({
    selector: 'button-panel',
    imports: [
      IconsModule
    ],
    templateUrl: './button-panel.component.html',
    styleUrl: './button-panel.component.css'
})
export class ButtonPanelComponent {
  @Input() info: PageControl = new PageControl();
}
