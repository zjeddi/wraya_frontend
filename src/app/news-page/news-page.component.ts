import { DateService } from './../services/date.service';
import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, Input, OnChanges } from '@angular/core';
import { NoItemFoundComponent } from "../templates/no-item-found/no-item-found.component";
import { PaginationComponent } from "../templates/pagination/pagination.component";
import { WebService } from '../services/web.service';
import { UtilService } from '../services/util.service';
import { PaginationData } from '../models/pagination-data.model';
import { RouterLink } from '@angular/router';
import { SessionService } from '../services/session.service';

@Component({
    selector: 'app-news-page',
    templateUrl: './news-page.component.html',
    styles: ``,
    imports: [CommonModule, NoItemFoundComponent, PaginationComponent, RouterLink]
})
export class NewsPageComponent implements OnChanges, AfterViewInit {
  @Input() type: string = "";
  @Input() tid: string = "";
  @Input() tindex: number = 0;
  @Input() page: number = 0;
  itemsreceived: boolean = false;
  paging: PaginationData = new PaginationData();
  contents: Array<any> = [];

  constructor(private webService: WebService, 
    private dateService: DateService,
    private utilService: UtilService,
    private sessionService: SessionService) { }

  async ngOnChanges() {
    let isGroup = (this.tid.length > 2);
    this.contents = [];
    this.itemsreceived = false;
    let response = (this.tid.length > 1) ? await this.webService.getGroupContents(this.tid, this.tindex, this.type, this.page) : 
                                await this.webService.getContents(this.type, this.page);
  
    this.itemsreceived = true;
    if (response.entity) {
      let pdata = response.entity;
      this.contents = [];

      for (let i = 0; i < pdata.items.length; i++) {
          let item = pdata.items[i];
          item.link = "/content/" + item.id + "/" + this.tid;
          item.detaildate = (isGroup) ? "" : this.dateService.detailDate(item.date);
          item.hasattachment = false;
          item.thumbnail = this.utilService.getThumbnail(item.thumbnail, !isGroup);
          let icon = this.utilService.getAttachmentIcon(item.hasfile);
          if (icon) {
            item.hasattachment = true;
            item.attachmenticon = icon;
          }

          this.contents.push(item);
      }

      this.paging.count = pdata.pages;
      this.paging.current = this.page;
      this.paging.base = "/news/" + this.tindex + "/" + this.type + "/";
      this.paging.appendix = "/" + this.tid;
    } else {
      this.utilService.modalAlert(response.message, "danger", false);
    }
  }

  ngAfterViewInit() {
    this.sessionService.setPageVisibleColumns(true, false, false, true, false, false, true, this.tid);
  }
}