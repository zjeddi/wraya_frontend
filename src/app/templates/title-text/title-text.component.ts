import { Component, Input } from '@angular/core';
import { PageControl } from '../../models/common/page-control.model';

@Component({
  selector: 'app-title-text',
  standalone: true,
  imports: [],
  templateUrl: './title-text.component.html',
  styles: ``
})
export class TitleTextComponent {
  @Input() info!: PageControl;
}
