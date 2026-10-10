import { DateService } from './../services/date.service';
import { AfterViewInit, Component, Input, OnChanges } from '@angular/core';
import { NoItemFoundComponent } from "../templates/no-item-found/no-item-found.component";
import { PaginationComponent } from "../templates/pagination/pagination.component";
import { WebService } from '../services/web.service';
import { UtilService } from '../services/util.service';
import { PaginationData } from '../models/pagination-data.model';
import { RouterLink } from '@angular/router';
import { SessionService } from '../services/session.service';
import { DeviceService } from '../services/device.service';
import { SlicePipe } from '@angular/common';
import { IconsModule } from '../templates/icons/icons.module';

@Component({
    selector: 'news-page',
    templateUrl: './news-page.component.html',
    styleUrl: './news-page.component.css',
    imports: [
      NoItemFoundComponent, 
      PaginationComponent, 
      RouterLink,
      IconsModule,
      SlicePipe
    ]
})
export class NewsPageComponent implements OnChanges, AfterViewInit {
  @Input() type: string = "";
  @Input() tid: string = "";
  @Input() tindex: number = 0;
  @Input() page: number = 0;
  itemsreceived: boolean = false;
  paging: PaginationData = new PaginationData();
  contents: Array<any> = [];
  screenMode: string = "";
  pagination: boolean = true;

  constructor(private webService: WebService, 
    private devicdService: DeviceService,
    private dateService: DateService,
    private utilService: UtilService,
    private sessionService: SessionService) { }

  ngOnInit() {  
    this.screenMode = this.devicdService.screenMode;
  }

  async ngOnChanges() {
    let ftitle = this.sessionService.data.config.imgalt;
    let isGroup = false;
    if (this.tid) {
      isGroup = true;
    }
    this.contents = [];
    this.itemsreceived = false;
    const response = (isGroup) ? await this.webService.getGroupContents(this.tid, this.tindex, this.type, this.page) :
                               await this.webService.getContents(this.type, this.page);

    this.itemsreceived = true;
    if (response.entity) {
      const pdata = response.entity;
      this.contents = [];

      for (let i = 0; i < pdata.length; i++) {
          let item = pdata[i];
          if (isGroup) {
            item.link = "/group/content/" + this.tid + "/" + item.id; 
          } else {
            item.link = "/content/" + item.id;
          }
          item.alt = ftitle + " : " + item.title; 
          item.detaildate = (isGroup) ? "" : this.dateService.detailDate(item.date);
          item.hasattachment = false;
          item.thumbnail = this.utilService.getThumbnail(item.thumbnail, !isGroup);
          const icon = this.utilService.getAttachmentIcon(item.hasfile);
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
        if (isGroup) {
          this.paging.base = "/group/news/" + this.tid + "/" + this.tindex + "/" + this.type + "/";
        } else {
          this.paging.base = "/news/" + this.type + "/";
        }
      }
    } else {
      await this.utilService.modalError(response.message, "danger", false);
    }
  }

  ngAfterViewInit() {
    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true, this.tid);
  }
}