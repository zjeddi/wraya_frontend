import { Component, Input } from '@angular/core';
import { PageControl } from '../../models/common/page-control.model';

@Component({
    selector: 'app-title-text',
    imports: [],
    templateUrl: './title-text.component.html',
    styleUrl: './title-text.component.less'
})
export class TitleTextComponent {
  @Input() info!: PageControl;
}
