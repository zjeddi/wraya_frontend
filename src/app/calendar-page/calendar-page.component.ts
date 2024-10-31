import { UtilService } from './../services/util.service';
import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { CalenderResponse } from '../models/calendar/calender-response.model';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { PageControl } from '../models/common/page-control.model';
import { WebService } from '../services/web.service';
import { SessionService } from '../services/session.service';
import { AuthService } from '../services/auth.service';
import { DeviceService } from '../services/device.service';
import { DateService } from '../services/date.service';
import { CalenderResponseMonth } from '../models/calendar/calender-response-month.model';

@Component({
  selector: 'app-calendar-page',
  standalone: true,
  imports: [CommonModule, NgbModule],
  templateUrl: './calendar-page.component.html',
  styles: ``
})
export class CalendarPageComponent implements OnInit, AfterViewInit {

  calendar: CalenderResponse = new CalenderResponse();
  wt: string = "";
  screenmode: string = "";
  monthName: string = "";
  control: PageControl = new PageControl();

  constructor(private deviceService: DeviceService, 
    private authService: AuthService,
    private sessionService: SessionService,
    private dateService: DateService,
    private utilService: UtilService,
    private webService: WebService
  ) { }

  async ngOnInit() {
    this.wt = this.authService.user.token;
    this.screenmode = this.deviceService.screenMode;

    await this.webService.getCalendar().subscribe(
      response => {
        this.calendar = response.entity;
        this.monthName = this.dateService.numToMonth(parseInt(this.calendar.today.substring(5, 7)));
        this.control.itemsreceived = true;
      }
    );
  }

  isActive(month: CalenderResponseMonth) {
    return (month.mname === this.monthName);
  }

  ngAfterViewInit() {
    this.utilService.setPageVisibleColumns(false, false, true, false, false);
  }
}
