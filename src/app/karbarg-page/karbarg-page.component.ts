import { WebService } from './../services/web.service';
import { SessionService } from './../services/session.service';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { KarbargList } from '../models/report/karbarg-list.model';
import { TitleTextComponent } from "../title-text/title-text.component";
import { NoItemFoundComponent } from "../no-item-found/no-item-found.component";
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { DeviceService } from '../services/device.service';
import { AuthService } from '../services/auth.service';
import { PageControl } from '../models/common/page-control.model';

@Component({
    selector: 'app-karbarg-page',
    standalone: true,
    templateUrl: './karbarg-page.component.html',
    styles: ``,
    imports: [CommonModule, TitleTextComponent, NoItemFoundComponent, NgbModule]
})
export class KarbargPageComponent {

  report: Array<KarbargList> = [];
  wt: string = "";
  screenmode: string = "";
  control: PageControl = new PageControl();

  constructor(private deviceService: DeviceService, 
    private authService: AuthService,
    private sessionService: SessionService,
    private webService: WebService
  ) { }

  async onNgInit() {
    this.sessionService.setPageVisibleColumns(false, false, true, false, true);
    this.wt = this.authService.user.token;
    this.screenmode = this.deviceService.screenMode;
    this.control.msg = "گزارش روزانه";
    this.control.msgtype = "text-info";

    await this.webService.getKarbargs().subscribe(
      response => {
        let pdata = response.entity;

        for (let i = 0; i < pdata.length; i++) {
          let month = pdata[i];
          this.report.push(month);
        }

        this.control.itemsreceived = true;
      }
    );
  }
}
