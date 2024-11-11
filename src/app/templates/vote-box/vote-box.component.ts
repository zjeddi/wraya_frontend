import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { VoteItem } from '../../models/vote-item.model';
import { WebService } from '../../services/web.service';
import { UtilService } from '../../services/util.service';
import { AuthService } from '../../services/auth.service';
import { ConstantService } from '../../services/constant.service';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-vote-box',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './vote-box.component.html',
  styleUrl: './vote-box.component.less'
})
export class VoteBoxComponent {
  @Input() vote: VoteItem = new VoteItem();

  constructor(private utilService: UtilService,
    private constantService: ConstantService,
    private authService: AuthService,
    private webService: WebService
    ) {  }

  async sendVote() {
    let msg = "";
    let mtype = "";
    if (!this.authService.authenticated) {
      msg = this.constantService.messages.loginFirstToVote;
      mtype = "warning";
    } else {
      let answer = "";
      let selectedOptions = 0;
      for (let i = 1; i <= this.vote.answers.length; i++) {
        let element = <HTMLInputElement>document.getElementById("voteOption" + i);
        if (element.checked) {
          answer += "," + i;
          selectedOptions++;
        }
      }
      if (answer) {
        if (selectedOptions > this.vote.maxAnswers) {
          msg = "حداکثر می توانيد " + this.vote.maxAnswers + " گزينه را انتخاب کنيد";
          mtype = "warning";
        }
        else {
          answer = answer.slice(1);
          const uname = this.authService.getFullName();
          let response = await this.webService.sendVote(this.vote.id, answer, uname);
          if (response.entity) {
            this.vote.submited = true;
            msg = "نظر شما با موفقيت ثبت گرديد";
            mtype = "success";
          } else {
            msg = response.message;
            mtype = "danger";
          }
        }
      }
      else {
        msg = this.constantService.messages.noOptionSelected;
        mtype = "warning";
      }
    }
    await this.utilService.modalAlert(msg, mtype, false);
  }

  async showVoteResult() {
    let response = await this.webService.getVoteResult(this.vote.id);
    if (response.entity)
    {
      let htm = "<table class='table'>";
      let pdata = response.entity;
      for (let i = 0; i < pdata.length; i++) {
        if (i < this.vote.answers.length) {
          let option = this.vote.answers[i];
          if (option) {
            const val = parseInt(pdata[i]);
            htm += "<tr style='vertical-align:top'><td style='width:50%'>" + option + "<small></td>";
            htm += "<td><div class='progress'><div class='progress-bar bg-warning' role='progressbar' style='width: " + val + "%' aria-valuenow='" + val + "' aria-valuemin='0' aria-valuemax='100'>" + val + "%</div></td></tr>";
          }
        }
      };
      htm += "</table>";

      this.utilService.modalHtm(this.vote.title, htm, true, "lg");
    }
    else {
      this.utilService.modalAlert(response.message, "danger", false);
    }
  }
}
