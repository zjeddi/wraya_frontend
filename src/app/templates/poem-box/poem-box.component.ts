import { Component, Input } from '@angular/core';
import { PoemItem } from '../../models/poem-item.model';
import { ConstantService } from '../../services/constant.service';

@Component({
  selector: 'app-poem-box',
  standalone: true,
  imports: [],
  templateUrl: './poem-box.component.html',
  styles: ``
})
export class PoemBoxComponent {
  constructor(private constantService: ConstantService) { }

  @Input() poem: PoemItem = new PoemItem();

  ngOnInit() {  
    this.poem.link = this.constantService.urls.resourceUri + "/Tools/" + this.poem.link;
  }  
}
