import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { VoteItem } from '../../models/vote-item.model';
import { FormsModule, NgForm } from '@angular/forms';
import { WebService } from '../../services/web.service';
import { UtilService } from '../../services/util.service';
import { AuthService } from '../../services/auth.service';
import { ConstantService } from '../../services/constant.service';

@Component({
  selector: 'app-vote-box',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './vote-box.component.html',
  styleUrl: './vote-box.component.less'
})
export class VoteBoxComponent {
  @Input() vote: VoteItem = new VoteItem();
  vresult: Array<any> =[];

  constructor(private utilService: UtilService,
    private constantService: ConstantService,
    private authService: AuthService,
    private webService: WebService
    ) {  }

  async sendVote() {
    if (!this.authService.authenticated) {
      this.utilService.modalAlert(this.constantService.messages.loginFirstToVote, "warning", false);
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
              this.utilService.modalAlert("حداکثر می توانيد " + this.vote.maxAnswers + " گزينه را انتخاب کنيد", "warning", false);
          }
          else {
              answer = answer.slice(1);

              const uname = this.authService.getFullName();

              this.webService.sendVote(this.vote.id, answer, uname).subscribe(
                response => {
                  this.vote.submited = true;
                  this.utilService.modalAlert("نظر شما با موفقيت ثبت گرديد", "success", false);
                });
              }
      }
      else {
          this.utilService.modalAlert(this.constantService.messages.noOptionSelected, "warning", false);
      }
    }
  }

  async showVoteResult() {
    this.webService.getVoteResult(this.vote.id).subscribe(
      response => {
        let htm = "<table style='width:90%; margin:10px auto 0px auto'>";
        let pdata = response.entity;
        for (let i = 0; i < pdata.length; i++) {
            if (i < this.vote.answers.length) {
                let option = this.vote.answers[i];
                if (option) {
                  const val = pdata[i];
                  htm += "<tr style='vertical-align:top'><td style='width:50%'>" + option + "<small></td>";
                  htm += "<td><div class='progress'><div class='progress-bar bg-warning' role='progressbar' style='width: " + val + "%' aria-valuenow='" + val + "' aria-valuemin='0' aria-valuemax='100'>" + val + "%</div></td></tr>";
                }
            }
        };
        htm += "</table>";

        this.utilService.modalHtm(this.vote.title, htm, true, "lg");
    })
  }
}
