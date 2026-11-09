import { AfterViewInit, Component, inject, Input, OnChanges } from '@angular/core';
import { ReportList } from '../models/report/report-list.model';
import { NoItemFoundComponent } from "../templates/no-item-found/no-item-found.component";
import { TitleTextComponent } from "../templates/title-text/title-text.component";
import { NgbModal, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { PageControl } from '../models/common/page-control.model';
import { WebService } from '../services/web.service';
import { AuthService } from '../services/auth.service';
import { DeviceService } from '../services/device.service';
import { UtilService } from '../services/util.service';
import { SessionService } from '../services/session.service';
import { IconsModule } from '../templates/icons/icons.module';
import { ReportPageComponent } from './report-page/report-page.component';

@Component({
    selector: 'report-page',
    templateUrl: './reports-page.component.html',
    styleUrl: './reports-page.component.css',
    imports: [
      NoItemFoundComponent, 
      TitleTextComponent, 
      NgbModule,
      IconsModule
    ]
})
export class ReportsPageComponent implements OnChanges, AfterViewInit {
  reports: Array<ReportList> = [];
  wt: string = "";
  screenmode: string = "";
  control: PageControl = new PageControl();
  @Input() type!: string;
  app!: boolean;
  setReportView: boolean = false;
  private modalService = inject(NgbModal);
  
  constructor(private deviceService: DeviceService, 
    private authService: AuthService,
    private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService
  ) { }

  async ngOnChanges() {
    this.wt = this.authService.user.token;
    this.screenmode = this.deviceService.screenMode;
    this.app = this.sessionService.data.app;
    this.reports = [];
    this.setReportView = this.sessionService.data.config.setReportView;

    this.control.itemsreceived = false;
    if (this.type === "R") this.control.msg = "ليست گزارشهای سالانه";
    else if (this.type === "M") this.control.msg = "ليست گزارشهای ماهانه";
    else if (this.type === "MT") this.control.msg = "ليست گزارشهای تجمعی ماهانه";
    else if (this.type === "P") this.control.msg = "ليست گزارشهای دوره ای";
    else if (this.type === "PT") this.control.msg = "ليست گزارشهای تجمعی دوره ای";
    else if (this.type === "D") this.control.msg = "ليست گزارشهای توصيفی ماهانه";
    else if (this.type === "PD") this.control.msg = "ليست گزارشهای توصيفی دوره ای";
    this.control.msgtype = "text-primary";

    const response = await this.webService.getReports(this.type);
    this.control.itemsreceived = true;
    if (response.entity) {
      const pdata = response.entity;

      for (let i = 0; i < pdata.length; i++) {
        let year = pdata[i];
        // for (let j = 0; j < year.reports.length; j++)
        // {
        //     year.reports[j].file = year.reports[j].file;
        //     //year.reports[j].file = this.utilService.getFilePath("Api.aspx?Function=GetReportFile&wt=" + this.wt + "&screen=" + this.screenmode + "&setReportView=" + (this.setReportView ? "1" : "0") + "&RID=" + this.type + "___" + year.reports[j].file + "___" + year.reports[j].all);
        // }
        this.reports.push(year);
      }

    } else {
      await this.utilService.modalError(response.message, "danger", false);
    }
  }

  ngAfterViewInit() {
    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true);
  }

  // async openReport(report: ReportData) {
  //   await this.utilService.modalUrl(report.title, report.file, "xl");
  // }

  async displayReport(fname: string, all: string) {
    const modalRef = await this.modalService.open(ReportPageComponent, { size: "lg", scrollable: true });
    modalRef.componentInstance.type = this.type;
    modalRef.componentInstance.filename = fname;
    modalRef.componentInstance.all = all;
  }
}
