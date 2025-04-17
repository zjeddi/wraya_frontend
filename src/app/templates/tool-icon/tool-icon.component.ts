import { ToolIcon } from '../../models/tool-icon.model';
import { Component, Input, OnChanges } from '@angular/core';
import { ConstantService } from '../../services/constant.service';

@Component({
    selector: 'app-tool-icon',
    imports: [],
    templateUrl: './tool-icon.component.html',
    styleUrl: './tool-icon.component.less'
})
export class ToolIconComponent implements OnChanges {
  constructor(private constantService: ConstantService) { 
  }

  @Input() ticon!: ToolIcon;

  ngOnChanges() {  
    if (!this.ticon.url.startsWith(this.constantService.urls.resourceUri)) {
      this.ticon.url = this.constantService.urls.resourceUri + "/Tools/" + this.ticon.url;
    }
  }  
}
