import { Component } from '@angular/core';
import { StarTagComponent } from "../templates/star-tag.component";
import { CommonModule } from '@angular/common';
import { PageControl } from '../models/common/page-control.model';
import { ReligionSelectComponent } from "../templates/religion-select/religion-select.component";
import { ButtonPanelComponent } from "../templates/button-panel/button-panel.component";
import { RestrictInputDirective } from './../directives/restrict-input.directive';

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
