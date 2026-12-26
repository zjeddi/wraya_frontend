import { UtilService } from './../services/util.service';
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { CalenderResponse } from '../models/calendar/calender-response.model';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { PageControl } from '../models/common/page-control.model';
import { WebService } from '../services/web.service';
import { AuthService } from '../services/auth.service';
import { DeviceService } from '../services/device.service';
import { DateService } from '../services/date.service';
import { CalenderResponseMonth } from '../models/calendar/calender-response-month.model';
import { CalenderResponseDay } from '../models/calendar/calender-response-day.model';
import { SessionService } from '../services/session.service';

@Component({
    selector: 'calendar-page',
    imports: [
      NgbModule
    ],
    templateUrl: './calendar-page.component.html',
    styleUrl: './calendar-page.component.css'
})
export class CalendarPageComponent implements OnInit, AfterViewInit {
  calendar: CalenderResponse = new CalenderResponse();
  wt: string = "";
  screenmode: string = "";
  monthName: string = "";
  control: PageControl = new PageControl();

  constructor(private deviceService: DeviceService, 
    private authService: AuthService,
    private dateService: DateService,
    private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService
  ) { }

  async ngOnInit() {
    this.wt = this.authService.user.token;
    this.screenmode = this.deviceService.screenMode;

    const response = await this.webService.getCalendar();
    this.control.itemsreceived = true;
    if (response.entity) {
        this.calendar.months = [];
        const clndr = response.entity;
        this.monthName = this.dateService.numToMonth(parseInt(clndr.today.substring(5, 7)));
        for (let mname in clndr.months) {
            let mitem = new CalenderResponseMonth();
            mitem.mname = mname;
            mitem.mdays = [];
            let mdays = clndr.months[mname];
            for (let i = 0; i < mdays.length; i++) {
                let day = mdays[i];
                let itemDay = new CalenderResponseDay();
                itemDay.c = day.c;
                itemDay.i = day.i;
                itemDay.t = day.t;
                mitem.mdays.push(itemDay);
            }
            this.calendar.months.push(mitem);
        }
    } else {
      await this.utilService.modalError(response.message, "danger", false);
    }
  }

  isActive(month: CalenderResponseMonth) {
    return (month.mname === this.monthName);
  }

  ngAfterViewInit() {
    this.sessionService.setPageVisibleColumns(true, false, true, false, true, true, true);
  }

  getHolidayCount(month: any): number {
      return month.mdays.filter((day: any) => day.i === '0').length;
  }
}
