import { Component } from '@angular/core';
import { StarTagComponent } from "../star-tag/star-tag.component";
import { CommonModule } from '@angular/common';
import { PageControl } from '../models/common/page-control.model';
import { ReligionSelectComponent } from "../religion-select/religion-select.component";
import { ButtonPanelComponent } from "../button-panel/button-panel.component";

@Component({
    selector: 'app-job-application-page',
    standalone: true,
    templateUrl: './job-application-page.component.html',
    styles: ``,
    imports: [StarTagComponent, CommonModule, ReligionSelectComponent, ButtonPanelComponent]
})
export class JobApplicationPageComponent {
  control: PageControl = new PageControl();
}
