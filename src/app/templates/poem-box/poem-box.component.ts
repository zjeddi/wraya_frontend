import { ExamInfo } from './../../models/exam/exam-info.model';
import { Component, Input, OnChanges } from '@angular/core';
import { PoemItem } from '../../models/poem-item.model';
import { ToolIconComponent } from "../tool-icon/tool-icon.component";
import { ToolIcon } from '../../models/tool-icon.model';

@Component({
    selector: 'app-poem-box',
    imports: [ToolIconComponent],
    templateUrl: './poem-box.component.html',
    styleUrl: './poem-box.component.less'
})
export class PoemBoxComponent implements OnChanges {
  @Input() poem: PoemItem = new PoemItem();
  icon: ToolIcon = {class:"Icon", url: "", title:"شاعر"};

  ngOnChanges() { 
    try {
      this.icon.url = this.poem.poet + ".webp";
    } catch (ex) {
      //console.log((ex as Error).message);
    }
  }  
}
