import { ConstantService } from './../services/constant.service';
import { Component, OnInit } from '@angular/core';
import { SessionService } from '../services/session.service';
import { FaqItem } from '../models/faq-item.model';
import { HtmBoxComponent } from "../templates/htm-box/htm-box.component";
import { WebService } from '../services/web.service';
import { UtilService } from '../services/util.service';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-faq-page',
  imports: [
    NgbModule, 
    HtmBoxComponent
  ],
  templateUrl: './faq-page.component.html',
  styleUrl: './faq-page.component.css'
})
export class FaqPageComponent implements OnInit {
  info: Array<FaqItem> = [];

  constructor(private sessionService: SessionService,
    private webService: WebService,
    private utilService: UtilService,
    private constantService: ConstantService) { }

  async ngOnInit() {
    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true);
    const response = await this.webService.getIntroduce("Faq");
    if (response.entity) {
        const pdata = response.entity;
        this.info = JSON.parse(pdata.context);
    } else {
      await this.utilService.modalAlert(this.constantService.messages.error, "danger", false);
    }
  }
}
