import { AfterViewInit, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DeviceService } from '../services/device.service';
import { SessionService } from '../services/session.service';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { EnsueBoxComponent } from '../templates/ensue-box/ensue-box.component';
import { HtmBoxComponent } from "../templates/htm-box/htm-box.component";
import { fadeInAnimation, slideInUpAnimation } from '../services/animations';

@Component({
    selector: 'app-reg-page',
    imports: [CommonModule, HtmBoxComponent],
    templateUrl: './reg-page.component.html',
    styleUrl: './reg-page.component.less',
    animations: [fadeInAnimation, slideInUpAnimation]
})
export class RegPageComponent implements OnInit, AfterViewInit {
  link: string = "";
  print: boolean = false;
  ensueType: boolean = false;
  context: string = "";
  screenMode: string = "";
	private modalService = inject(NgbModal);

  constructor(private router: Router, 
    private deviceService: DeviceService,
    private sessionService: SessionService
  ) { }

  async regEnsue() {
		const modalRef = await this.modalService.open(EnsueBoxComponent);
		modalRef.componentInstance.type = "0";
		modalRef.componentInstance.showPrint = this.print;
		modalRef.componentInstance.schoolName = this.sessionService.data.config.ftitle;
		modalRef.componentInstance.schoolAddress = this.sessionService.data.config.contact.address;
  }

  regFormPage() {
    this.router.navigate([this.link]);
  }

  ngOnInit() {
    this.screenMode = this.deviceService.screenMode;
    this.link = this.sessionService.data.sregdata.link ? "/reg/add" : "";
    this.ensueType = this.sessionService.data.sregdata.ensue;
    this.print = this.sessionService.data.sregdata.print;
    this.context = this.sessionService.data.sregdata.context;
    if (!this.ensueType && this.link && !this.context) {
        this.regFormPage();
    }
  }

  ngAfterViewInit() {
    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true);
  }
}
