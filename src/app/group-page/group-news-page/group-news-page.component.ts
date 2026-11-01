import { GroupSettingsService } from './../../services/group-settings.service';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { NewsGridComponent } from "../../templates/news-grid/news-grid.component";
import { NoItemFoundComponent } from "../../templates/no-item-found/no-item-found.component";
import { PaginationData } from '../../models/pagination-data.model';
import { WebService } from '../../services/web.service';
import { DeviceService } from '../../services/device.service';
import { UtilService } from '../../services/util.service';
import { SessionService } from '../../services/session.service';
import { NewsMetaItem } from '../../models/news/news-meta-item.model';

@Component({
  selector: 'group-news-page',
  imports: [
    NewsGridComponent, 
    NoItemFoundComponent
  ],
  templateUrl: './group-news-page.component.html',
  styleUrl: './group-news-page.component.css'
})
export class GroupNewsPageComponent implements OnChanges {
  @Input() type: string = "";
  @Input() tid: string = "";
  @Input() tindex: number = 0;
  @Input() page: number = 0;
  itemsreceived: boolean = false;
  paging: PaginationData = new PaginationData();
  contents: Array<NewsMetaItem> = [];
  screenMode: string = "";
  pagination: boolean = true;

  constructor(private webService: WebService, 
    private devicdService: DeviceService,
    private utilService: UtilService,
    private groupSettingsService: GroupSettingsService,
    private sessionService: SessionService) { }

  async ngOnChanges(changes: SimpleChanges) {
    if (changes['type'] || changes['tid'] || changes['tindex'] || changes['page']) {
      this.screenMode = this.devicdService.screenMode;
      this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true, this.tid);
      await this.groupSettingsService.ensureSettings(this.tid);
      let ftitle = this.sessionService.data.config.imgalt;
      this.contents = [];
      this.itemsreceived = false;
      const response = await this.webService.getGroupContents(this.tid, this.tindex, this.type, this.page);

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
            item.link = "/group/content/" + this.tid + "/" + item.id; 
            pitem.alt = ftitle + " : " + item.title; 
            item.detaildate = "";
            item.hasattachment = false;
            item.thumbnail = this.utilService.getThumbnail(pitem.thumbnail, false);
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
          this.paging.base = "/group/news/" + this.tid + "/" + this.tindex + "/" + this.type + "/";
        }
      } else {
        await this.utilService.modalError(response.message, "danger", false);
      }
    }
  }
}
