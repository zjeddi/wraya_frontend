import { Component, Input, OnChanges } from '@angular/core';
import { PageControl } from '../../models/common/page-control.model';
import { UtilService } from '../../services/util.service';
import { SessionService } from '../../services/session.service';
import { WebService } from '../../services/web.service';

@Component({
    selector: 'group-links-page',
    imports: [],
    templateUrl: './group-links-page.component.html',
    styleUrl: './group-links-page.component.css'
})
export class GroupLinksPageComponent implements OnChanges {
  @Input() tid: string = "";
  @Input() group: string = "";
  control: PageControl = new PageControl();
  items: Array<any> = [];

  constructor(private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService) { }

  async ngOnChanges() {
    this.group = decodeURI(this.group);
    this.control.itemsreceived = false;
    this.sessionService.setPageVisibleColumns(false, true, false, false, true, false, false, true, true, true, this.tid);

    this.items = [];
    const response = await this.webService.getGroupLinks(this.tid, this.group);
    this.control.itemsreceived = true;
    if (response.entity) {
        const pdata = response.entity;
        for (let i = 0; i < pdata.length; i++) {
            const clink = { link: decodeURIComponent(pdata[i].l), title: pdata[i].t, abstract: pdata[i].a };
            this.items.push(clink);
        }
    } else {
      await this.utilService.modalError(response.message, "danger", false);
    }
  }
}
