import { SessionService } from './../../services/session.service';
import { SlicePipe } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PaginationComponent } from "../pagination/pagination.component";
import { PaginationData } from '../../models/pagination-data.model';
import { ConstantService } from '../../services/constant.service';
import { NewsMetaItem } from '../../models/news/news-meta-item.model';

@Component({
  selector: 'news-grid',
  imports: [
    RouterLink,
    SlicePipe,
    PaginationComponent
],
  templateUrl: './news-grid.component.html',
  styleUrl: './news-grid.component.css'
})
export class NewsGridComponent implements OnInit {
  @Input() contents: Array<NewsMetaItem> = [];
  @Input() count: number = 10;
  @Input() tid: string = "";
  @Input() showmeta: boolean = true;
  @Input() pagination: boolean = false;
  @Input() alllink: boolean = false;
  @Input() paging!: PaginationData;
  hideNewsLink: boolean = false;  

  constructor(private constantService: ConstantService,
    private sessionService: SessionService
  ) {};

  ngOnInit() {
    this.hideNewsLink = this.sessionService.data.config.hideNewsLink;
  }

  getNewsLink() {
    if (this.tid) {
      if (this.tid.length > 2) {
        return "/group/news/" + this.tid + "/98/all/0";
      }
    }
    
    return this.constantService.links.fpNewsLink;
  }
}
