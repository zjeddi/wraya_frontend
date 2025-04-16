import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageControl } from '../../models/common/page-control.model';

@Component({
    selector: 'app-button-panel',
    imports: [CommonModule],
    templateUrl: './button-panel.component.html',
    styleUrl: './button-panel.component.less'
})
export class ButtonPanelComponent {
  @Input() info: PageControl = new PageControl();
}
