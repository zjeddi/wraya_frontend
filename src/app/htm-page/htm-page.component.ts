import { Component, Input, OnChanges } from '@angular/core';
import { WebService } from '../services/web.service';
import { UtilService } from '../services/util.service';
import { HtmBoxComponent } from "../templates/htm-box/htm-box.component";

@Component({
  selector: 'app-htm-page',
  standalone: true,
  imports: [HtmBoxComponent],
  templateUrl: './htm-page.component.html',
  styles: ``
})
export class HtmPageComponent implements OnChanges {
  @Input() target: string = "";
  context: string = "";

  constructor(private webService: WebService,
    private utilService: UtilService) {  }

  async ngOnChanges() {
    this.utilService.setPageVisibleColumns(false, false, true, false, false);
    let response = await this.webService.getIntroduce(this.target);
    if (response.entity) {
        let pdata = response.entity;
        this.context = pdata.context;
    } else {
      this.utilService.modalAlert(response.message, "danger", false);
    }
  }
}
