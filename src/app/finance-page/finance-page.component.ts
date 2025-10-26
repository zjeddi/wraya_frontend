import { Component, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { UtilService } from '../services/util.service';
import { SessionService } from '../services/session.service';
import { WebService } from '../services/web.service';

@Component({
    selector: 'app-finance-page',
    imports: [CommonModule, NgbModule],
    templateUrl: './finance-page.component.html',
    styleUrl: './finance-page.component.less'
})
export class FinancePageComponent implements OnChanges{
  activeTuitionPayment: boolean = false;
  activeTransportPayment: boolean = false;
  activeMealPayment: boolean = false;
  activeOtherPayment: boolean = false;
  minTuitionPayment: boolean = false;
  minTransportPayment: boolean = false;
  minMealPayment: boolean = false;
  minOtherPayment: boolean = false;
  transactions: { [id: string]: any; } = {};
  debt: any = { tuition: 0, transport: 0, credit: 0 };

  constructor(private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService) { }

  paymentLink(ttype: string, tdebt: number) {
    this.utilService.paymentLink(this.sessionService.data.config.finance.terminalInfos, ttype, tdebt);
  }

  async ngOnChanges() {
    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true);
    this.activeTuitionPayment = this.sessionService.data.config.finance.terminalInfos.activeTuitionPayment;
    this.activeTransportPayment = this.sessionService.data.config.finance.terminalInfos.activeTransportPayment;
    this.activeMealPayment = this.sessionService.data.config.finance.terminalInfos.activeMealPayment;
    this.activeOtherPayment = this.sessionService.data.config.finance.terminalInfos.activeOtherPayment;
    this.minTuitionPayment = this.sessionService.data.config.finance.terminalInfos.minTuitionPayment;
    this.minTransportPayment = this.sessionService.data.config.finance.terminalInfos.minTransportPayment;
    this.minMealPayment = this.sessionService.data.config.finance.terminalInfos.minMealPayment;
    this.minOtherPayment = this.sessionService.data.config.finance.terminalInfos.minOtherPayment;

    const response = await this.webService.getPaymentData();
    if (response.entity) {
      const pdata = response.entity;
      this.debt = pdata.debt;
      this.transactions = pdata.transactions;
    }
  }
}
