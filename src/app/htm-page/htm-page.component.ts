import { Component, Input, OnChanges } from '@angular/core';
import { WebService } from '../services/web.service';
import { UtilService } from '../services/util.service';
import { HtmBoxComponent } from "../templates/htm-box/htm-box.component";
import { SessionService } from '../services/session.service';
import { fadeInAnimation } from '../services/animations';

@Component({
    selector: 'htm-page',
    imports: [
      HtmBoxComponent
    ],
    templateUrl: './htm-page.component.html',
    styleUrl: './htm-page.component.css',
    animations: [fadeInAnimation]
})
export class HtmPageComponent implements OnChanges {
  @Input() target: string = "";
  context: string = "";

  constructor(private webService: WebService,
    private utilService: UtilService,
    private sessionService: SessionService) {  }

  async ngOnChanges() {
    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true);
    const response = await this.webService.getIntroduce(this.target);
    if (response.entity) {
        const pdata = response.entity;
        this.context = pdata.context;
    } else {
      await this.utilService.modalError(response.message, "danger", false);
    }
  }
}
