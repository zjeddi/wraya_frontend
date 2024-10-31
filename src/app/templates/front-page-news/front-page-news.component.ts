import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewsItem } from '../../models/news/news-item.model';
import { ConstantService } from '../../services/constant.service';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-front-page-news',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterOutlet],
  templateUrl: './front-page-news.component.html',
  styles: ``
})
export class FrontPageNewsComponent {
  constructor(private constantService: ConstantService) {
  };

  pageSize: number = 10;
  @Input() news: Array<NewsItem> = [];

  getNewsLink() {
    return this.constantService.links.fpNewsLink;
  }
}
