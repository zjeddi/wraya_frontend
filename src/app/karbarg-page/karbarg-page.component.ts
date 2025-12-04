import { WebService } from './../services/web.service';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { KarbargList } from '../models/report/karbarg-list.model';
import { TitleTextComponent } from "../templates/title-text/title-text.component";
import { NoItemFoundComponent } from "../templates/no-item-found/no-item-found.component";
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { DeviceService } from '../services/device.service';
import { AuthService } from '../services/auth.service';
import { PageControl } from '../models/common/page-control.model';
import { UtilService } from '../services/util.service';
import { SessionService } from '../services/session.service';

@Component({
    selector: 'app-karbarg-page',
    templateUrl: './karbarg-page.component.html',
    styles: ``,
    imports: [CommonModule, TitleTextComponent, NoItemFoundComponent, NgbModule]
})
export class KarbargPageComponent {

  report: Array<KarbargList> = [];
  wt: string = "";
  screenmode: string = "";
  control: PageControl = new PageControl();
  setReportView: boolean = false;

  constructor(private deviceService: DeviceService, 
    private authService: AuthService,
    private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService
  ) { }

  async onNgInit() {
    this.report = [];
    this.control.itemsreceived = false;
    this.wt = this.authService.user.token;
    this.screenmode = this.deviceService.screenMode;
    this.control.msg = "گزارش روزانه";
    this.control.msgtype = "text-primary";
    this.setReportView = this.sessionService.data.config.setReportView;

    const response = await this.webService.getKarbargs();
    this.control.itemsreceived = true;
    if (response.entity) {
        const pdata = response.entity;

        for (let i = 0; i < pdata.length; i++) {
          const month = pdata[i];
          this.report.push(month);
        }

    } else {
      await this.utilService.modalError(response.message, "danger", false);
    }
  }

  ngAfterViewInit()	{
    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true);
  }
}
