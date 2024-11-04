import { AfterViewInit, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DeviceService } from '../services/device.service';
import { SessionService } from '../services/session.service';
import { UtilService } from '../services/util.service';

@Component({
  selector: 'app-japp-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './japp-page.component.html',
  styles: ``
})

export class JappPageComponent implements OnInit, AfterViewInit {
  link: any;
  ensueType: any;
  context: string = "";
  screenMode: string = "";

  constructor(private router: Router, 
    private deviceService: DeviceService,
    private utilService: UtilService,
    private sessionService: SessionService
  ) { }

  jappEnsue() {
    throw new Error('Method not implemented.');
  }
 
  jappFormPage() {
    this.router.navigate([this.link]);
  }

  ngOnInit() {
    this.screenMode = this.deviceService.screenMode;
    this.link = this.sessionService.data.jappdata.link ? "/japp/add" : "";
    this.ensueType = this.sessionService.data.jappdata.ensue;
    this.context = this.sessionService.data.jappdata.context;
    if (!this.ensueType && this.link && !this.context) {
      this.jappFormPage();
    }
  }

  ngAfterViewInit() {
    this.utilService.setPageVisibleColumns(false, false, true, false, false);
  }
}
