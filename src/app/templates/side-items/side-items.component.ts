import { Component, Input, OnInit } from '@angular/core';

@Component({
    selector: 'side-items',
    templateUrl: './side-items.component.html',
    styleUrl: './side-items.component.css',
    imports: []
})

export class SideItemsComponent implements OnInit {
  constructor() { }

  @Input() items: Array<string> = [];
  sitems!: Array<any>;

  ngOnInit() {
    this.sitems = [];

    for (let i = 0; i < this.items.length; i++) {
      const item = this.items[i];
      let sitem = { title: item, type: item, content: "", visible: true};
      this.sitems.push(sitem);
    }
  }
}
