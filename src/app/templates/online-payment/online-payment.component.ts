import { Component, inject, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { UtilService } from '../../services/util.service';
import { WebService } from '../../services/web.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
    selector: 'app-online-payment',
    imports: [CommonModule, FormsModule],
    templateUrl: './online-payment.component.html',
    styleUrl: "./online-payment.component.less"
})
export class OnlinePaymentComponent implements OnInit {
  activeModal = inject(NgbActiveModal);
  @Input() type: string = "";
  @Input() ncode: string = "";
  @Input() debt: number = 0;
  @Input() bank: string = "";
  @Input() min: number = 0;
  amount!: number;
  
  constructor(private utilService: UtilService,
    private webService: WebService) { }

  async ngOnInit() {
    if (this.debt > 0) {
      this.amount = this.debt;
    } else if (this.min > 0) {
      this.amount = this.min;
    }
    if (this.min === this.debt) {
      await this.payOnline();
    }
  }

  async payOnline() {
    if (this.amount > 0) {
        if (this.amount >= this.min && ((this.amount <= this.debt) || this.debt == 0)) {
          this.activeModal.close("ok");
          //const link = "http://www.rayaschool.ir/gschool/a.aspx";
          //window.open(link, "_blank", "toolbar=yes,scrollbars=yes,resizable=yes,width=800,height=600");

          const response = await this.webService.getPaymentLink(this.type, this.amount, this.ncode);
          if (response.entity) {
                const link = response.entity.url;
                this.activeModal.close("ok");
                if (link) {
                  window.open(link, "_blank", "toolbar=yes,scrollbars=yes,resizable=yes,width=800,height=600");
                } else {
                  await this.utilService.alertError();                 
                }
          }
          else {
            await this.utilService.modalAlert("متاسفانه مشکلی رخ داد. لطفا بعدا امتحان کنيد", "danger", false);
          }
        } else if (this.amount < this.min) {
          await this.utilService.modalAlert("حداقل بايد " + this.min + " ريال وارد کنيد", "danger", false);
        } else {
          await this.utilService.modalAlert("شما بيش از مبلغ بدهی را وارد کرده ايد!", "danger", false);
        }
    } else {
      await this.utilService.alertIncompleteForm();
    }
  }
}
