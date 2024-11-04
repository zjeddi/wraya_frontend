import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ClockBoxComponent } from "../clock-box/clock-box.component";

@Component({
    selector: 'app-date-box',
    standalone: true,
    templateUrl: './date-box.component.html',
    styles: ``,
    imports: [CommonModule, ClockBoxComponent]
})
export class DateBoxComponent {

  @Input() items: Array<string> = [];
}
