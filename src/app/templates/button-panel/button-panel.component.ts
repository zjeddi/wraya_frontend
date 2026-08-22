import { Component, Input } from '@angular/core';
import { PageControl } from '../../models/common/page-control.model';

@Component({
    selector: 'app-button-panel',
    imports: [],
    templateUrl: './button-panel.component.html',
    styleUrl: './button-panel.component.css'
})
export class ButtonPanelComponent {
  @Input() info: PageControl = new PageControl();
}
