import { ConstantService } from '../../services/constant.service';
import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Ayeh } from '../../models/ayeh.model';
import { HtmBoxComponent } from "../htm-box/htm-box.component";

@Component({
    selector: 'app-ayeh-box',
    imports: [
      CommonModule, 
      HtmBoxComponent
    ],
    templateUrl: './ayeh-box.component.html',
    styleUrl: './ayeh-box.component.css'
})
export class AyehBoxComponent {
  constructor(private constantService: ConstantService) { }

  @Input() ayeh: Ayeh = new Ayeh();

  getTafsirLink() {
    return this.constantService.urls.resourceUri + "/Tools/Quran/" + this.ayeh.soorehnum + "/" + this.ayeh.ayeh + ".mp3";
  }
    
  getTadaborLink() {  
    return this.constantService.urls.taddaborLink + "&SOID=" + this.ayeh.soorehnum + "&AYID=" + this.ayeh.ayeh;
  }  
}
