import { Component, HostListener, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModal, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { UtilService } from '../services/util.service';
import { SessionService } from '../services/session.service';
import { AuthService } from '../services/auth.service';
import { CacheService } from '../services/cache.service';
import { OnlineTransactionsComponent } from './online-transactions/online-transactions.component';
import { TempDataTypes } from '../models/enums/temp-data-types';
import { PaymentEvents } from '../models/enums/payment-events';

@Component({
    selector: 'finance-page',
    imports: [
      CommonModule, 
      NgbModule
    ],
    templateUrl: './finance-page.component.html',
    styleUrl: './finance-page.component.css'
})

export class FinancePageComponent implements OnInit {
  private modalService = inject(NgbModal);
  @HostListener("window:storage", ["$event"])
  onStorageChange(event: StorageEvent) {
    console.log("Finance LocalStorage Change");
    if (event.key === PaymentEvents.TUITION_PAYMENT) {
        console.log("Finance TUITION detection");
        const amount = event.newValue;
        console.log("Finance TUITION payment : " + amount);
        console.log("Finance LocalStorage value : ");
        console.log(localStorage);
        this.cacheService.deletePaymentAmountData(PaymentEvents.TUITION_PAYMENT);
        console.log("Finance LocalStorage value after deletion : ");
        if (amount) {
          this.tuitionDebtLabelClass += " highlight-label";
          console.log("Finance current tuition debt value : " + this.authService.user.debtcredit.tuition);
          this.authService.user.debtcredit.tuition -= parseInt(amount);
          console.log("Finance new tuition debt value : " + this.authService.user.debtcredit.tuition);
          this.sessionService.data.deleteTempData(TempDataTypes.TRANSACTIONS);
          console.log("Finance invalidating transactions cache");
        }
    } else if (event.key === PaymentEvents.TRANSPORT_PAYMENT) {
        console.log("Finance TRANSPORT detection");
        const amount = event.newValue;
        console.log("Finance TRANSPORT payment : " + amount);
        console.log("Finance LocalStorage value : ");
        console.log(localStorage);
        this.cacheService.deletePaymentAmountData(PaymentEvents.TRANSPORT_PAYMENT);
        console.log("Finance LocalStorage value after deletion : ");
        if (amount) {
          this.tuitionDebtLabelClass += " highlight-label";
          console.log("Finance current transport debt value : " + this.authService.user.debtcredit.transport);
          this.authService.user.debtcredit.transport -= parseInt(amount);
          console.log("Finance new transport debt value : " + this.authService.user.debtcredit.transport);
          this.sessionService.data.deleteTempData(TempDataTypes.TRANSACTIONS);
          console.log("Finance invalidating transactions cache");
        }
    } else if (event.key === PaymentEvents.BILL_PAYMENT) {
        console.log("Finance BILL detection");
        const amount = event.newValue;
        console.log("Finance BILL payment : " + amount);
        console.log("Finance LocalStorage value : ");
        console.log(localStorage);
        console.log("Finance LocalStorage value after deletion : ");
        this.cacheService.deletePaymentAmountData(PaymentEvents.BILL_PAYMENT);
        if (amount) {
          console.log("Finance current bills:");
          console.log(this.bills);
          const bid = parseInt(this.ttype.split('_')[1]);
          this.updateBillRemain(bid, 0);
          console.log("Finance new bills:");
          console.log(this.bills);
          this.sessionService.data.deleteTempData(TempDataTypes.TRANSACTIONS);
          console.log("Finance invalidating transactions cache");
        }
    }
  }

  tuitionDebtLabelClass: string = "tuition-debt-label";
  transportDebtLabelClass: string = "transport-debt-label";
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
  ttype: string = "";

  constructor(private utilService: UtilService,
    public authService: AuthService,
    private cacheService: CacheService,
    private sessionService: SessionService) {}

  async paymentLink(ttype: string, bill: any) {
    let tdebt = 0;
    this.ttype = ttype;
    if (ttype === "tuition") {
      tdebt = this.authService.user.debtcredit.tuition;
    } else if (ttype === "transport") {
      tdebt = this.authService.user.debtcredit.transport;
    } else if (ttype === "bill") {
      ttype = "bill_" + bill.id;
      tdebt = bill.remain;
    }

    const mdl = await this.utilService.paymentLink(this.sessionService.data.config.finance.terminalInfos, ttype, tdebt, this.authService.user.ncode);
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
    const modalRef = await this.modalService.open(OnlineTransactionsComponent, { size: "lg", scrollable: true });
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
}
