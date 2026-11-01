import { DateService } from './../services/date.service';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { NoItemFoundComponent } from "../templates/no-item-found/no-item-found.component";
import { WebService } from '../services/web.service';
import { UtilService } from '../services/util.service';
import { PaginationData } from '../models/pagination-data.model';
import { SessionService } from '../services/session.service';
import { DeviceService } from '../services/device.service';
import { NewsGridComponent } from "../templates/news-grid/news-grid.component";
import { NewsMetaItem } from '../models/news/news-meta-item.model';

@Component({
    selector: 'news-page',
    templateUrl: './news-page.component.html',
    styleUrl: './news-page.component.css',
    imports: [
    NoItemFoundComponent,
    NewsGridComponent
]
})
export class NewsPageComponent implements OnChanges {
  @Input() type: string = "";
  @Input() tindex: number = 0;
  @Input() page: number = 0;
  itemsreceived: boolean = false;
  paging: PaginationData = new PaginationData();
  contents: Array<NewsMetaItem> = [];
  screenMode: string = "";
  pagination: boolean = true;

  constructor(private webService: WebService, 
    private devicdService: DeviceService,
    private dateService: DateService,
    private utilService: UtilService,
    private sessionService: SessionService) { }

  async ngOnChanges(changes: SimpleChanges) {
    if (changes['type'] || changes['tid'] || changes['tindex'] || changes['page']) {
      this.screenMode = this.devicdService.screenMode;
      this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true, "");
      let ftitle = this.sessionService.data.config.imgalt;
      this.contents = [];
      this.itemsreceived = false;
      const response = await this.webService.getContents(this.type, this.page);

      this.itemsreceived = true;
      if (response.entity) {
        const pdata = response.entity;
        this.contents = [];

        for (let i = 0; i < pdata.length; i++) {
            let pitem = pdata[i];
            let item: NewsMetaItem = new NewsMetaItem();
            item.id = pitem.id; 
            item.title = pitem.title; 
            item.date = pitem.date; 
            item.content = pitem.content; 
            item.password = pitem.password; 
            item.link = "/content/" + item.id;
            item.alt = ftitle + " : " + item.title; 
            item.detaildate = this.dateService.detailDate(item.date);
            item.hasattachment = false;
            item.thumbnail = this.utilService.getThumbnail(pitem.thumbnail, true);
            const icon = this.utilService.getAttachmentIcon(pitem.hasfile);
            if (icon) {
              item.hasattachment = true;
              item.attachmenticon = icon;
            }

            this.contents.push(item);
        }

        this.paging.count = 1000; 
        this.pagination = ((pdata.length >= 10) || (this.page != 0));
        this.paging.showNext = (pdata.length >= 10);
        this.paging.showLast = false;

        if (this.pagination)
        {
          this.paging.current = this.page;
          this.paging.base = "/news/" + this.type + "/";
        }
      } else {
        await this.utilService.modalError(response.message, "danger", false);
      }
    }
  }
}