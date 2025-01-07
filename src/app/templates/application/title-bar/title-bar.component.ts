import { SessionService } from './../../../services/session.service';
import { Component } from '@angular/core';

@Component({
  selector: 'app-title-bar',
  imports: [],
  templateUrl: './title-bar.component.html',
  styleUrl: './title-bar.component.less'
})
export class TitleBarComponent {

  constructor(private sessionService: SessionService) {} 

  getTitle() {
    return this.sessionService.data.ftitle.replace("@", " ").replace("#", " ");
  }
}
