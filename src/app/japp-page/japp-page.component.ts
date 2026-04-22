import { AfterViewInit, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DeviceService } from '../services/device.service';
import { SessionService } from '../services/session.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { EnsueBoxComponent } from '../templates/ensue-box/ensue-box.component';
import { HtmBoxComponent } from "../templates/htm-box/htm-box.component";
import { fadeInAnimation, slideInUpAnimation } from '../services/animations';

@Component({
    selector: 'app-japp-page',
    imports: [CommonModule, HtmBoxComponent],
    templateUrl: './japp-page.component.html',
    styleUrl: './japp-page.component.less',
    animations: [fadeInAnimation, slideInUpAnimation]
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
    private sessionService: SessionService
  ) { }

  async jappEnsue() {
		const modalRef = await this.modalService.open(EnsueBoxComponent);
		modalRef.componentInstance.type = "1";
		modalRef.componentInstance.showPrint = this.print;
		modalRef.componentInstance.schoolName = this.sessionService.data.config.ftitle;
		modalRef.componentInstance.schoolAddress = this.sessionService.data.config.contact.address;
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
    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true);
  }
}
