import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { TitleTextComponent } from "../templates/title-text/title-text.component";
import { NoItemFoundComponent } from "../templates/no-item-found/no-item-found.component";
import { PrincipalData } from '../models/principal/principal-data.model';
import { PageControl } from '../models/common/page-control.model';
import { DeviceService } from '../services/device.service';
import { AuthService } from '../services/auth.service';
import { WebService } from '../services/web.service';
import { UtilService } from '../services/util.service';

@Component({
    selector: 'app-discipline-page',
    standalone: true,
    templateUrl: './discipline-page.component.html',
    styles: ``,
    imports: [CommonModule, TitleTextComponent, NoItemFoundComponent]
})
export class DisciplinePageComponent {
  disipline: Array<PrincipalData> = [];
  wt: string = "";
  screenmode: string = "";
  @Input() type!: number;
  control: PageControl = new PageControl();

  
  constructor(private deviceService: DeviceService, 
    private authService: AuthService,
    private utilService: UtilService,
    private webService: WebService
  ) { }

  async ngOnChanges() {
    await this.webService.getDisiplineReports(this.type).subscribe(
      response => {
        this.disipline = response.entity;

        this.control.itemsreceived = true;
      }
    );
  }

  onNgInit() {
    this.wt = this.authService.user.token;
    this.screenmode = this.deviceService.screenMode;

    if (this.type === 0) this.control.msg = "ليست غيبت ها";
    else if (this.type === 1) this.control.msg = "ليست تاخير ها";
    else if (this.type === 2) this.control.msg = "موارد بی نظمی در کلاس";
    else if (this.type === 3) this.control.msg = "موارد اخراج از کلاس";
    else if (this.type === 4) this.control.msg = "تشويقهای انضباطی";
    else if (this.type === 5) this.control.msg = "ديگر موارد انضباطی";
    else if (this.type === 6) this.control.msg = "موارد انضباطی خاص";
    this.control.msgtype = "text-info";
  }

  ngAfterViewInit()	{
    this.utilService.setPageVisibleColumns(true, true, true, true, false);
  }
}
