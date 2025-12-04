import { TempData } from '../../models/common/temp-data.model';
import { SessionService } from '../../services/session.service';
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UtilService } from '../../services/util.service';
import { WebService } from '../../services/web.service';
import { NgbActiveModal, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { TempDataTypes } from '../../models/enums/temp-data-types';

@Component({
  selector: 'app-online-transactions',
  imports: [CommonModule, NgbModule],
  templateUrl: './online-transactions.component.html',
  styleUrl: './online-transactions.component.less'
})
export class OnlineTransactionsComponent implements OnInit {
  activeModal = inject(NgbActiveModal);
  haveTransactions: boolean = false;
  transactions: { [id: string]: any; } = {};
  dataLoaded: boolean = false;

  constructor(private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService) { }
  
  async ngOnInit() {
    const tempData = this.sessionService.data.getTempData(TempDataTypes.TRANSACTIONS)
    if (tempData) {
        this.dataLoaded = true;
        this.transactions = JSON.parse(tempData);
        this.haveTransactions = (Object.values(this.transactions).length > 0);
    } else {
      const response = await this.webService.getTransactionsData();
      this.dataLoaded = true;
      if (response.entity) {
        const pdata = response.entity;
        this.transactions = pdata;
        this.haveTransactions = (Object.values(this.transactions).length > 0);
        this.sessionService.data.setTempData(TempDataTypes.TRANSACTIONS, JSON.stringify(pdata));
      } else {
        await this.utilService.modalError(response.message, "danger", false);
      }
    }
  }
}
