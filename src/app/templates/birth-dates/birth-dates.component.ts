import { CommonModule } from '@angular/common';
import { ToolIcon } from '../../models/tool-icon.model';
import { Component, Input, OnInit } from '@angular/core';
import { ToolIconComponent } from "../tool-icon/tool-icon.component";
import { BirthDate } from '../../models/birth-date.model';
import { bdatesAnimation } from '../../services/animations';

@Component({
    selector: 'app-birth-dates',
    templateUrl: './birth-dates.component.html',
    styleUrl: './birth-dates.component.less',
    imports: [ToolIconComponent, CommonModule],
    animations: [bdatesAnimation]
})
export class BirthDatesComponent implements OnInit {

  icon : ToolIcon = {class: "Icon", title: "تبريک تولد", url: "baloon.webp"};
  @Input() bdates: Array<BirthDate> = [];
  @Input() className!: string;

  ngOnInit() {

    
  }
}
