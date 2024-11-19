import { Component, Input } from '@angular/core';
import { UtilService } from '../services/util.service';
import { SessionService } from '../services/session.service';
import { HtmBoxComponent } from "../templates/htm-box/htm-box.component";

@Component({
  selector: 'app-group-about-page',
  standalone: true,
  imports: [HtmBoxComponent],
  templateUrl: './group-about-page.component.html',
  styles: ``
})
export class GroupAboutPageComponent {
  @Input() tid: string = "";
  context: string = "";

  constructor(private utilService: UtilService,
    private sessionService: SessionService) {  }

  async ngOnChanges() {
    this.sessionService.setPageVisibleColumns(true, false, false, true, false, false, true, this.tid);
    this.context = this.sessionService.groupData.about;
  }
}
