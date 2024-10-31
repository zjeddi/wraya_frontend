import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { HadisItem } from '../../models/hadis-item.model';
import { ToolIconComponent } from "../tool-icon/tool-icon.component";

@Component({
    selector: 'app-hadis-box',
    standalone: true,
    templateUrl: './hadis-box.component.html',
    styles: ``,
    imports: [CommonModule, ToolIconComponent]
})
export class HadisBoxComponent {
  constructor() { }

  @Input() hadis: HadisItem = new HadisItem();

}
