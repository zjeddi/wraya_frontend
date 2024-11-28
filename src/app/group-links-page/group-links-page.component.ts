import { Component, Input, OnChanges } from '@angular/core';
import { TitleTextComponent } from "../templates/title-text/title-text.component";
import { CommonModule } from '@angular/common';
import { PageControl } from '../models/common/page-control.model';
import { UtilService } from '../services/util.service';
import { SessionService } from '../services/session.service';
import { WebService } from '../services/web.service';

@Component({
    selector: 'app-group-links-page',
    imports: [TitleTextComponent, CommonModule],
    templateUrl: './group-links-page.component.html',
    styles: ``
})
export class GroupLinksPageComponent implements OnChanges {
  @Input() tid: string = "";
  @Input() title: string = "";
  @Input() group: string = "";
  control: PageControl = new PageControl();
  items: Array<any> = [];

  constructor(private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService) { }

  async ngOnChanges() {
    this.title = decodeURI(this.title);
    this.group = decodeURI(this.group);
    this.control.itemsreceived = false;
    this.sessionService.setPageVisibleColumns(false, false, false, true, false, false, true, this.tid);
    this.control.msgtype = "info";
    this.control.msg = this.title;

    this.items = [];
    let response = await this.webService.getGroupLinks(this.tid, this.group);
    this.control.itemsreceived = true;
    if (response.entity) {
        const pdata = response.entity;
        for (let i = 0; i < pdata.length; i++) {
            const clink = { link: decodeURIComponent(pdata[i].l), title: pdata[i].t, abstract: pdata[i].a };
            this.items.push(clink);
        }
    } else {
      this.utilService.modalAlert(response.message, "danger", false);
    }
  }
}
