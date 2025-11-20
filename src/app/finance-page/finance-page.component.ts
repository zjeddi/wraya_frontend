import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModal, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { UtilService } from '../services/util.service';
import { SessionService } from '../services/session.service';
import { AuthService } from '../services/auth.service';
import { CacheService } from '../services/cache.service';
import { OnlineTransactionsComponent } from '../templates/online-transactions/online-transactions.component';
import { TempDataTypes } from '../models/enums/temp-data-types';

@Component({
    selector: 'app-finance-page',
    imports: [CommonModule, NgbModule],
    templateUrl: './finance-page.component.html',
    styleUrl: './finance-page.component.less'
})

export class FinancePageComponent implements OnInit {
  private modalService = inject(NgbModal);
  activeTuitionPayment: boolean = false;
  activeTransportPayment: boolean = false;
  activeMealPayment: boolean = false;
  activeOtherPayment: boolean = false;
  minTuitionPayment: boolean = false;
  minTransportPayment: boolean = false;
  minMealPayment: boolean = false;
  minOtherPayment: boolean = false;
  bills: Array<any> = [];
  cheques: Array<any> = [];

  constructor(private utilService: UtilService,
    public authService: AuthService,
    private cacheService: CacheService,
    private sessionService: SessionService) { }

  async paymentLink(ttype: string, bill: any) {
    let tdebt = 0;
    if (ttype === "tuition") {
      tdebt = this.authService.user.debtcredit.tuition;
    } else if (ttype === "transport") {
      tdebt = this.authService.user.debtcredit.transport;
    } else if (ttype === "bill") {
      ttype = "bill_" + bill.id;
      tdebt = bill.remain;
    }

    const mdl = await this.utilService.paymentLink(this.sessionService.data.config.finance.terminalInfos, ttype, tdebt);
    mdl.result.then(
      (result) => {
        this.finalizePayment(ttype);
        this.sessionService.data.deleteTempData(TempDataTypes.TRANSACTIONS);
      },
      (reason) => {
        this.finalizePayment(ttype);
        this.sessionService.data.deleteTempData(TempDataTypes.TRANSACTIONS);
      }
    );
  }

  updateBillRemain(billId: number, remain: number) {
    for (let i = 0; i < this.bills.length; i++) {
      if (this.bills[i].id === billId) {
        this.bills[i].remain = remain;
        return;
      }
    }
  }

  async loadTransactions() {
    const modalRef = await this.modalService.open(OnlineTransactionsComponent, { size: "lg" });
  }

  async ngOnInit() {
    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true);
    this.bills = this.getBills(this.authService.user.bills);
    this.cheques = this.getCheques(this.authService.user.cheques);
    this.activeTuitionPayment = this.sessionService.data.config.finance.terminalInfos.activeTuitionPayment;
    this.activeTransportPayment = this.sessionService.data.config.finance.terminalInfos.activeTransportPayment;
    this.activeMealPayment = this.sessionService.data.config.finance.terminalInfos.activeMealPayment;
    this.activeOtherPayment = this.sessionService.data.config.finance.terminalInfos.activeOtherPayment;
    this.minTuitionPayment = this.sessionService.data.config.finance.terminalInfos.minTuitionPayment;
    this.minTransportPayment = this.sessionService.data.config.finance.terminalInfos.minTransportPayment;
    this.minMealPayment = this.sessionService.data.config.finance.terminalInfos.minMealPayment;
    this.minOtherPayment = this.sessionService.data.config.finance.terminalInfos.minOtherPayment;
  }

  getBills(bills: any[]) {
    let rbills: Array<any> = [];
    for (let i = 0; i < bills.length; i++) {
      let bll = bills[i];
      let bill = {id: bll.id, title: bll.title, amount: bll.amount, deadline: bll.deadline, remain: bll.remain, style: "bill" };
      if (bill.remain === 0) {
        bill.style += " bill-payed";
      }
      rbills.push(bill);
    }

    return rbills;
  }

  getCheques(cheques: any[]) {
    let rcheques: Array<any> = [];
    for (let i = 0; i < cheques.length; i++) {
      let ch = cheques[i];
      let cheque = {id: ch.id, cdate: ch.cdate, amount: ch.amount, bank: ch.bank, comment: "", style: "cheque" };
      if (ch.guarantee) {
        cheque.comment = "چک ضمانتی";
        cheque.style += " GuaranteeCheque";
      } else {
        if (ch.pdate) {
          cheque.style = " PassCheque";
        } else if (ch.rdate) {
          cheque.comment = "چک برگشتی - تاريخ برگشت چک : " + ch.rdate;
          cheque.style = " ReturnCheque";
        } else {

        }
      }
      rcheques.push(cheque);
    }
    return rcheques;
  }

  finalizePayment(ttype: string) {
    const amount = this.cacheService.getPaymentAmountData();
    if (amount) {
      this.cacheService.deletePaymentAmountData();
      if (ttype === "tuition") {
        this.authService.user.debtcredit.tuition -= parseInt(amount!);
      } else if (ttype === "transport") {
        this.authService.user.debtcredit.transport -= parseInt(amount!);
      } else if (ttype.startsWith("bill")) {
        const bid = parseInt(ttype.split('_')[1]);
        this.updateBillRemain(bid, 0);
      }
    }
  }
}
