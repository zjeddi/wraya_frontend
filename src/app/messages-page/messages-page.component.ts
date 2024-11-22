import { SessionService } from './../services/session.service';
import { WebService } from './../services/web.service';
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { Message } from '../models/message.model';
import { CommonModule } from '@angular/common';
import { NoItemFoundComponent } from "../templates/no-item-found/no-item-found.component";
import { UtilService } from '../services/util.service';
import { PageControl } from '../models/common/page-control.model';
import { HtmBoxComponent } from "../templates/htm-box/htm-box.component";

@Component({
    selector: 'app-messages-page',
    standalone: true,
    templateUrl: './messages-page.component.html',
    styles: `bi { width: 30px; height: 30px; display: inline-block }`,
    imports: [CommonModule, NoItemFoundComponent, HtmBoxComponent]
})
export class MessagesPageComponent implements OnInit, AfterViewInit {

  messages: Array<Message> = [];
  control: PageControl = new PageControl();
  
  constructor(private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService
  ) { }

  async deleteMessage(msgId: number, row: number) {
    if (this.utilService.confirm()) {
      let response = await this.webService.deleteMessage(msgId);
      if (response.entity) {
          this.messages[row].hidden = true;
      } else {
        this.utilService.modalAlert(response.message, "danger", false);
      }
    }
  }

  async ngOnInit() {
    this.control.itemsreceived = false;
    this.control.msg = "";
    this.messages = [];
    let response = await this.webService.getMessages();
    this.control.itemsreceived = true;
    if (response.entity) {
        let pdata = response.entity;

        for (let i = 0; i < pdata.length; i++) {
          let msg = pdata[i];
          msg.class = "";
          if (msg.type % 10 === 0) {
              msg.class = "danger";
          } else if (msg.type % 10 === 2) {
              msg.class = "success";
          }
          msg.visited = (msg.operation === 1);
          this.messages.push(msg);
        }
    } else {
      this.utilService.modalAlert(response.message, "danger", false);
    }
  }

  ngAfterViewInit() {
    this.sessionService.setPageVisibleColumns(true, false, false, true, false, false, true);
  }
}
