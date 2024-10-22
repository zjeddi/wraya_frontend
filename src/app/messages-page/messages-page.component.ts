import { SessionService } from './../services/session.service';
import { WebService } from './../services/web.service';
import { Component } from '@angular/core';
import { Message } from '../models/message.model';
import { CommonModule } from '@angular/common';
import { NoItemFoundComponent } from "../no-item-found/no-item-found.component";
import { UtilService } from '../services/util.service';
import { PageContact } from '../models/bootstrap/page-contact.model';
import { PageControl } from '../models/common/page-control.model';

@Component({
    selector: 'app-messages-page',
    standalone: true,
    templateUrl: './messages-page.component.html',
    styles: ``,
    imports: [CommonModule, NoItemFoundComponent]
})
export class MessagesPageComponent {

  messages: Array<Message> = [];
  control: PageControl = new PageControl();
  
  constructor(private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService
  ) { }

  async deleteMessage(msgId: number, row: number) {
    if (this.utilService.confirm()) {
      await this.webService.deleteMessage(msgId).subscribe(
        response => {
          this.messages[row].hidden = true;
        }
      );
    }
  }

  async ngOnInit() {
    this.sessionService.setPageVisibleColumns(false, false, true, false, true);

    await this.webService.getMessages().subscribe(
      response => {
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
        this.control.itemsreceived = true;
      }
    );
  }
}
