import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ToolIconComponent } from "../tool-icon/tool-icon.component";
import { JokeItem } from '../../models/joke-item.model';

@Component({
    selector: 'app-joke-box',
    standalone: true,
    templateUrl: './joke-box.component.html',
    styles: ``,
    imports: [CommonModule, ToolIconComponent]
})
export class JokeBoxComponent {
  constructor() { }

  @Input() showIcon: boolean = false;
  
  @Input() joke: JokeItem = new JokeItem();
}
