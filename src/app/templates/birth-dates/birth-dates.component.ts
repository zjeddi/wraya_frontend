import { CommonModule } from '@angular/common';
import { ToolIcon } from '../../models/tool-icon.model';
import { Component, Input, input } from '@angular/core';
import { ToolIconComponent } from "../tool-icon/tool-icon.component";
import { BirthDate } from '../../models/birth-date.model';

@Component({
    selector: 'app-birth-dates',
    standalone: true,
    templateUrl: './birth-dates.component.html',
    styles: ``,
    imports: [ToolIconComponent, CommonModule]
})
export class BirthDatesComponent {

  icon : ToolIcon = {class: "Icon", title: "تبريک تولد", url: "balloon.png"};
  @Input() bdates: Array<BirthDate> = [];
}
