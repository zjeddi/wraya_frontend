import { DateService } from './../services/date.service';
import { SessionService } from './../services/session.service';
import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { NoItemFoundComponent } from "../no-item-found/no-item-found.component";
import { PaginationComponent } from "../pagination/pagination.component";
import { WebService } from '../services/web.service';
import { UtilService } from '../services/util.service';
import { PaginationData } from '../models/pagination-data.model';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
    selector: 'app-news-page',
    standalone: true,
    templateUrl: './news-page.component.html',
    styles: ``,
    imports: [CommonModule, NoItemFoundComponent, PaginationComponent, RouterOutlet, RouterLink]
})
export class NewsPageComponent {
  contents: Array<any> = [];
  @Input() type!: string;
  @Input() page!: number;
  paging: PaginationData = new PaginationData();

  constructor(private webService: WebService, 
    private sessionService: SessionService,
    private dateService: DateService,
    private utilService: UtilService) { }

  async ngOnChanges() {
    this.sessionService.setPageVisibleColumns(false, false, true, false, true);
    await this.webService.getContents(this.type, this.page).subscribe(
      response => {
        let pdata = response.entity;

        for (let i = 0; i < pdata.items.length; i++) {
            let item = pdata.items[i];
            item.link = "/content/" + item.id;
            item.detaildate = this.dateService.detailDate(item.date);
            item.hasattachment = false;
            item.thumbnail = this.utilService.getThumbnail(item.thumbnail, true);
            let icon = this.utilService.getAttachmentIcon(item.hasfile);
            if (icon) {
              item.hasattachment = true;
              item.attachmenticon = icon;
            }

            this.contents.push(item);
        };

        let pagingBase = "/news/" + this.type + "/";
        this.paging = { pageCount: pdata.pages, prev: (this.page - 1), next: (this.page + 1), firstPage: pagingBase + "0", prevPage: pagingBase + (this.page - 1), nextPage: pagingBase + (this.page + 1), lastPage: pagingBase + (pdata.pages - 1) };
      });
  }
}