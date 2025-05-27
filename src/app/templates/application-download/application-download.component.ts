import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { SessionService } from '../../services/session.service';

@Component({
  selector: 'app-application-download',
  imports: [],
  templateUrl: './application-download.component.html',
  styleUrl: './application-download.component.less',
})
export class ApplicationDownloadComponent implements OnChanges {
  @Input() sid: number = 0;
  apptitle: string = "برنامک رايامدرسه";
  androidtitle: string = "برنامک اندرويد رايامدرسه";
  appdownloadtitle: string = "لينک دريافت برنامک اندرويد رايامدرسه";

  constructor(private sessionService: SessionService) { }

  ngOnChanges() {
    let ftitle = this.sessionService.data.config.ftitle;
    this.apptitle = ftitle + " : " + this.apptitle;
    this.androidtitle = ftitle + " : " + this.androidtitle;
    this.appdownloadtitle = ftitle + " : " + this.appdownloadtitle;
  }
}
