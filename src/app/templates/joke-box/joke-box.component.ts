import { Component, Input } from '@angular/core';
import { JokeItem } from '../../models/joke-item.model';

@Component({
    selector: 'app-joke-box',
    templateUrl: './joke-box.component.html',
    styleUrl: './joke-box.component.css',
    imports: []
})
export class JokeBoxComponent {
  @Input() icon: boolean = false;
  @Input() joke: JokeItem = new JokeItem();
}
