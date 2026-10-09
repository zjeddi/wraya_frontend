import { SessionService } from './../services/session.service';
import { WebService } from './../services/web.service';
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { Message } from '../models/message.model';
import { NoItemFoundComponent } from "../templates/no-item-found/no-item-found.component";
import { UtilService } from '../services/util.service';
import { PageControl } from '../models/common/page-control.model';
import { HtmBoxComponent } from "../templates/htm-box/htm-box.component";
import { IconsModule } from '../templates/icons/icons.module';

@Component({
    selector: 'messages-page',
    imports: [ 
      NoItemFoundComponent, 
      HtmBoxComponent,
      IconsModule
    ],
    templateUrl: './messages-page.component.html',
    styleUrl: './messages-page.component.css'
})
export class MessagesPageComponent implements OnInit, AfterViewInit {

  messages: Array<Message> = [];
  control: PageControl = new PageControl();
  
  constructor(private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService
  ) { }

  async deleteMessage(msgId: number, row: number) {
    if (await this.utilService.confirm()) {
      const response = await this.webService.deleteMessage(msgId);
      if (response.entity) {
          this.messages[row].hidden = true;
      } else {
        await this.utilService.modalError(response.message, "danger", false);
      }
    }
  }

  async ngOnInit() {
    this.control.itemsreceived = false;
    this.control.msg = "";
    this.messages = [];
    const response = await this.webService.getMessages();
    this.control.itemsreceived = true;
    if (response.entity) {
        const pdata = response.entity;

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
      await this.utilService.modalError(response.message, "danger", false);
    }
  }

  ngAfterViewInit() {
    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true);
  }
}
