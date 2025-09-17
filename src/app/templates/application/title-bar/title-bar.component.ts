import { SessionService } from './../../../services/session.service';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-title-bar',
  imports: [],
  templateUrl: './title-bar.component.html',
  styleUrl: './title-bar.component.less'
})
export class TitleBarComponent {
  @Input() maxWidth!: string;
  constructor(private sessionService: SessionService) {} 

  getTitle() {
    return this.sessionService.data.config.shortTitle.replace("@", " ").replace("#", " ");
  }
}
