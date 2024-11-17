import { AfterViewInit, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DeviceService } from '../services/device.service';
import { SessionService } from '../services/session.service';
import { UtilService } from '../services/util.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { EnsueBoxComponent } from '../templates/ensue-box/ensue-box.component';

@Component({
  selector: 'app-japp-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './japp-page.component.html',
  styles: ``
})

export class JappPageComponent implements OnInit, AfterViewInit {
  link: string = "";
  ensueType: boolean = false;
  print: boolean = false;
  context: string = "";
  screenMode: string = "";
	private modalService = inject(NgbModal);

  constructor(private router: Router, 
    private deviceService: DeviceService,
    private utilService: UtilService,
    private sessionService: SessionService
  ) { }

  jappEnsue() {
		const modalRef = this.modalService.open(EnsueBoxComponent);
		modalRef.componentInstance.type = "1";
		modalRef.componentInstance.showPrint = this.print;
		modalRef.componentInstance.schoolName = this.sessionService.data.title;
		modalRef.componentInstance.schoolAddress = this.sessionService.data.contactInfo.address;
  }
 
  jappFormPage() {
    this.router.navigate([this.link]);
  }

  ngOnInit() {
    this.screenMode = this.deviceService.screenMode;
    this.link = this.sessionService.data.jappdata.link ? "/japp/add" : "";
    this.print = this.sessionService.data.jappdata.print;
    this.ensueType = this.sessionService.data.jappdata.ensue;
    this.context = this.sessionService.data.jappdata.context;
    if (!this.ensueType && this.link && !this.context) {
      this.jappFormPage();
    }
  }

  ngAfterViewInit() {
    this.sessionService.setPageVisibleColumns(true, false, false, true, false, false, true);
  }
}
