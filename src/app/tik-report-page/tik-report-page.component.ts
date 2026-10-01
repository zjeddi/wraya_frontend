import { AfterViewInit, Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { SessionService } from '../services/session.service';
import { WebService } from '../services/web.service';
import { UtilService } from '../services/util.service';
import { PageControl } from '../models/common/page-control.model';
import { TitleTextComponent } from "../templates/title-text/title-text.component";
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NoItemFoundComponent } from "../templates/no-item-found/no-item-found.component";

@Component({
  selector: 'tik-report-page',
  imports: [
    TitleTextComponent, 
    NgbModule, 
    NoItemFoundComponent
  ],
  templateUrl: './tik-report-page.component.html',
  styleUrl: './tik-report-page.component.css'
})
export class TikReportPageComponent implements AfterViewInit {
  wt: string = "";
  control: PageControl = new PageControl();
  reports : Array<any> = [];

  constructor(private authService: AuthService,
    private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService
  ) { }

  async ngAfterViewInit() {
    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true);

    this.wt = this.authService.user.token;
    this.control.itemsreceived = false;
    this.control.msg = "ليست گزارش آزمونهای تيکخوان";
    this.control.msgtype = "text-primary";

    this.reports = [];
    const response = await this.webService.getTikReaderReports();
    this.control.itemsreceived = true;
    if (response.entity) {
      const pdata = response.entity;

      for (let i = 0; i < pdata.length; i++) {
        let report = {"title": pdata[i].Item1, "items": JSON.parse(pdata[i].Item2)};
        this.reports.push(report) ;
      }
    } else {
      await this.utilService.modalError(response.message, "danger", false);
    }
  }
}
