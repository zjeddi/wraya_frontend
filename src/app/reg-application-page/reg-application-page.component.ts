import { Component } from '@angular/core';
import { PageControl } from '../models/common/page-control.model';
import { CommonModule } from '@angular/common';
import { StarTagComponent } from "../star-tag/star-tag.component";
import { ButtonPanelComponent } from "../button-panel/button-panel.component";
import { TitleTextComponent } from "../title-text/title-text.component";

@Component({
    selector: 'app-reg-application-page',
    standalone: true,
    templateUrl: './reg-application-page.component.html',
    styles: ``,
    imports: [CommonModule, StarTagComponent, ButtonPanelComponent, TitleTextComponent]
})
export class RegApplicationPageComponent {
  control: PageControl = new PageControl();
  reg: any;

  print() {
    throw new Error('Method not implemented.');
  }
}
