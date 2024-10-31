import { ConstantService } from '../../services/constant.service';
import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Ayeh } from '../../models/ayeh.model';

@Component({
  selector: 'app-ayeh-box',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ayeh-box.component.html',
  styles: ``
})
export class AyehBoxComponent {

  constructor(private constantService: ConstantService) { }

  @Input() ayeh: Ayeh = new Ayeh();
  getTadaborLink() {  
    return this.constantService.urls.taddaborLink + "&SOID=" + this.ayeh.sooreh + "&AYID=" + this.ayeh.ayeh;
  }  
}
