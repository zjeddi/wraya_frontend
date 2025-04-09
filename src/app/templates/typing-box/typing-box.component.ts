import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-typing-box',
  templateUrl: './typing-box.component.html',
  styleUrl: './typing-box.component.less'
})
export class TypingBoxComponent {
  @Input() notes!: Array<string>;

}
