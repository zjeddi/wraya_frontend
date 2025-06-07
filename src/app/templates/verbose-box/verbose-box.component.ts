import { Component, Input } from '@angular/core';
import { VerboseItem } from '../../models/verbose-item.model';
import { ToolIconComponent } from "../tool-icon/tool-icon.component";
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-verbose-box',
    imports: [CommonModule, ToolIconComponent],
    templateUrl: './verbose-box.component.html',
    styleUrl: './verbose-box.component.less'
})
export class VerboseBoxComponent {
  @Input() verbose: VerboseItem = new VerboseItem();
  @Input() icon: boolean = false;
}
