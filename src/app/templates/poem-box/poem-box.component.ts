import { Component, Input, OnChanges } from '@angular/core';
import { PoemItem } from '../../models/poem-item.model';
import { ToolIconComponent } from "../tool-icon/tool-icon.component";
import { ToolIcon } from '../../models/tool-icon.model';

@Component({
  selector: 'app-poem-box',
  standalone: true,
  imports: [ToolIconComponent],
  templateUrl: './poem-box.component.html',
  styles: ``
})
export class PoemBoxComponent implements OnChanges {
  @Input() poem: PoemItem = new PoemItem();
  icon: ToolIcon = {class:"Icon", url: "", title:"لطيفه روز"};

  ngOnChanges() {  
    this.icon.url = this.poem.poet + ".png";
  }  
}
