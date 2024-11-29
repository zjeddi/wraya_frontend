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
  constructor(private constantService: ConstantService) {
  };

  pageSize: number = 10;
  @Input() news: Array<NewsItem> = [];
  @Input() tid: string = "";

  getNewsLink() {
    if (this.tid === "-") {
      return this.constantService.links.fpNewsLink;
    } else {
      return this.constantService.links.fpNewsLink.replace("/-", ("/" + this.tid));
    }
  }
}
