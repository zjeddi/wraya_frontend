import { SessionService } from './../../services/session.service';
import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { ReportCardComponent } from "../report-card/report-card.component";
import { ReportPayload } from '../report-card/report.models';
import { WebService } from '../../services/web.service';
import { UtilService } from '../../services/util.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'report-page',
  imports: [
    ReportCardComponent
  ],
  templateUrl: './report-page.component.html',
  styleUrl: './report-page.component.css'
})
export class ReportPageComponent implements OnInit {
  @Input() filename: string = "";
  @Input() type: string = "";
  @Input() all: string = "";
  protected readonly payload = signal<ReportPayload | null>(null);
  hideDgrades: boolean = false;
  activeModal = inject(NgbActiveModal);

  constructor(private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService) { }

  async ngOnInit() {
    const setReportView = this.sessionService.data.config.setReportView;
    this.hideDgrades = this.sessionService.data.config.hideDGrading;
    const response = await this.webService.getReportFile(setReportView ? "1" : "0", this.type, this.filename, this.all);
    if (response.entity) {
      this.payload.set(response.entity);
    } else {
      await this.activeModal.close();
      await this.utilService.modalError(response.message, "danger", false);
    }
  }
}
