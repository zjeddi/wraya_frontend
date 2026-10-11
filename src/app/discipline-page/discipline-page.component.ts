import { AfterViewInit, Component, Input, OnChanges } from '@angular/core';
import { TitleTextComponent } from "../templates/title-text/title-text.component";
import { NoItemFoundComponent } from "../templates/no-item-found/no-item-found.component";
import { PrincipalData } from '../models/principal/principal-data.model';
import { PageControl } from '../models/common/page-control.model';
import { DeviceService } from '../services/device.service';
import { WebService } from '../services/web.service';
import { UtilService } from '../services/util.service';
import { SessionService } from '../services/session.service';
import { IconsModule } from '../templates/icons/icons.module';

@Component({
    selector: 'discipline-page',
    templateUrl: './discipline-page.component.html',
    styleUrl: './discipline-page.component.css',
    imports: [
      TitleTextComponent, 
      NoItemFoundComponent,
      IconsModule
    ]
})
export class DisciplinePageComponent implements OnChanges, AfterViewInit {
  disipline: Array<PrincipalData> = [];
  screenmode: string = "";
  @Input() type!: string;
  control: PageControl = new PageControl();
  
  constructor(private deviceService: DeviceService, 
    private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService
  ) { }

  async ngOnChanges() {
    this.disipline = [];
    this.control.itemsreceived = false;
    if (this.type === "0") this.control.msg = "ليست " + this.sessionService.data.config.prtitles[0] + " ها";
    else if (this.type === "1") this.control.msg = "ليست " + this.sessionService.data.config.prtitles[1] + "ها";
    else if (this.type === "2") this.control.msg = "موارد " + this.sessionService.data.config.prtitles[2];
    else if (this.type === "3") this.control.msg = "موارد " + this.sessionService.data.config.prtitles[3];
    else if (this.type === "4") this.control.msg = "موارد " + this.sessionService.data.config.prtitles[4];
    else if (this.type === "5") this.control.msg = this.sessionService.data.config.prtitles[5];
    else if (this.type === "6") this.control.msg = this.sessionService.data.config.prtitles[6];
    else if (this.type === "7") this.control.msg = this.sessionService.data.config.prtitles[7];
    this.control.msgtype = "text-primary";

    const response = await this.webService.getDisiplineReports(this.type);
    this.control.itemsreceived = true;
    if (response.entity) {
      this.disipline = response.entity;
    } else {
      await this.utilService.modalError(response.message, "danger", false);
    }
  }

  ngAfterViewInit()	{
    this.screenmode = this.deviceService.screenMode;
    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true);
  }
}
