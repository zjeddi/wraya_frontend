import { Component, Input } from '@angular/core';
import { SessionService } from '../../services/session.service';
import { HtmBoxComponent } from "../../templates/htm-box/htm-box.component";

@Component({
    selector: 'group-about-page',
    imports: [
      HtmBoxComponent
    ],
    templateUrl: './group-about-page.component.html',
    styles: ``
})
export class GroupAboutPageComponent {
  @Input() tid: string = "";
  context: string = "";

  constructor(private sessionService: SessionService) {  }

  async ngOnChanges() {
    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true, this.tid);
    this.context = this.sessionService.groupData.about;
  }
}
