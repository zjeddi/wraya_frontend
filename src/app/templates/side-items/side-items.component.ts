import { ConstantService } from '../../services/constant.service';
import { Component, Input, OnInit } from '@angular/core';
import { ToolIcon } from '../../models/tool-icon.model';
import { SessionData } from '../../models/common/session-data.model';

@Component({
    selector: 'side-items',
    templateUrl: './side-items.component.html',
    styleUrl: './side-items.component.css',
    imports: []
})

export class SideItemsComponent implements OnInit {
  constructor(private constantService: ConstantService) { }

  @Input() items: Array<string> = [];
  @Input() direction: string = "";
  data!: SessionData;
  sitems!: Array<any>;

  yearPoem: ToolIcon = this.constantService.icons.yearPoem;
  farajPray: ToolIcon = this.constantService.icons.farajPray;

  ngOnInit() {
    this.sitems = [];

    for (let i = 0; i < this.items.length; i++) {
      const item = this.items[i];
      let sitem = { title: item, type: item, content: "", visible: true};
      this.sitems.push(sitem);
    }
  }
}
