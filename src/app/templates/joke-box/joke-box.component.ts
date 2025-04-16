import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ToolIconComponent } from "../tool-icon/tool-icon.component";
import { JokeItem } from '../../models/joke-item.model';

@Component({
    selector: 'app-joke-box',
    templateUrl: './joke-box.component.html',
    styleUrl: './joke-box.component.less',
    imports: [CommonModule, ToolIconComponent]
})
export class JokeBoxComponent {
  @Input() icon: boolean = false;
  @Input() joke: JokeItem = new JokeItem();
}
