import { ToolIcon } from '../../models/tool-icon.model';
import { Component, Input } from '@angular/core';
import { ToolIconComponent } from "../../templates/tool-icon/tool-icon.component";
import { BirthDate } from '../../models/birth-date.model';
import { bdatesAnimation } from '../../services/animations';

@Component({
    selector: 'birth-dates',
    templateUrl: './birth-dates.component.html',
    styleUrl: './birth-dates.component.css',
    imports: [
      ToolIconComponent
    ],
    animations: [bdatesAnimation]
})
export class BirthDatesComponent {

  icon : ToolIcon = {class: "Icon", title: "تبريک تولد", url: "baloon.webp"};
  @Input() bdates: Array<BirthDate> = [];
  @Input() className!: string;

}
