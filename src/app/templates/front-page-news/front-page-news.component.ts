import { SessionService } from './../../services/session.service';
import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewsItem } from '../../models/news/news-item.model';
import { ConstantService } from '../../services/constant.service';
import { RouterLink } from '@angular/router';
import { DeviceService } from '../../services/device.service';

@Component({
    selector: 'app-front-page-news',
    imports: [CommonModule, RouterLink],
    templateUrl: './front-page-news.component.html',
    styleUrl: './front-page-news.component.less'
})
export class FrontPageNewsComponent implements OnInit {
  @Input() news: Array<NewsItem> = [];
  @Input() count: number = 0;
  @Input() tid: string = "";
  pageSize: number = 10;
  app: boolean = false;
  screenMode: string = "";
  hideNewLink: boolean = false;  

  constructor(private constantService: ConstantService,
    private devicdService: DeviceService,
    public sessionService: SessionService
  ) {};

  ngOnInit() {
    this.app = this.sessionService.data.app;
    this.hideNewLink = this.sessionService.data.config.hideNewsLink;
    this.screenMode = this.devicdService.screenMode;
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
