import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ClockWidgetComponent } from "../clock-widget/clock-widget.component";

@Component({
    selector: 'app-date-box',
    standalone: true,
    templateUrl: './date-box.component.html',
    styles: ``,
    imports: [CommonModule, ClockWidgetComponent]
})
export class DateBoxComponent {

  @Input() items: Array<string> = [];
}
