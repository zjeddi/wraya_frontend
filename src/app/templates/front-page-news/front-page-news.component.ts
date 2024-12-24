import { SessionService } from './../../services/session.service';
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewsItem } from '../../models/news/news-item.model';
import { ConstantService } from '../../services/constant.service';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-front-page-news',
    imports: [CommonModule, RouterLink],
    templateUrl: './front-page-news.component.html',
    styles: ``
})
export class FrontPageNewsComponent {
  constructor(private constantService: ConstantService,
    public sessionService: SessionService
  ) {};

  pageSize: number = 10;
  @Input() news: Array<NewsItem> = [];
  @Input() count: number = 0;
  @Input() tid: string = "";

  getNewsLink() {
    if (this.tid) {
      if (this.tid.length > 2) {
        return "/group/news/" + this.tid + "/98/all/0";
      }
    }
    
    return this.constantService.links.fpNewsLink;
  }
}
