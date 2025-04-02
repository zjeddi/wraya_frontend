import { SessionService } from './../../services/session.service';
import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewsItem } from '../../models/news/news-item.model';
import { ConstantService } from '../../services/constant.service';
import { RouterLink } from '@angular/router';
import { DeviceService } from '../../services/device.service';
import { bounceUpAnimation } from '../../services/animations';

@Component({
    selector: 'app-front-page-news',
    imports: [CommonModule, RouterLink],
    templateUrl: './front-page-news.component.html',
    styleUrl: './front-page-news.component.less',
    animations: [bounceUpAnimation]
})
export class FrontPageNewsComponent implements OnInit {
  constructor(private constantService: ConstantService,
    private devicdService: DeviceService,
    public sessionService: SessionService
  ) {};

  pageSize: number = 10;
  @Input() news: Array<NewsItem> = [];
  @Input() count: number = 0;
  @Input() tid: string = "";
  app: boolean = false;
  screenMode: string = "";

  ngOnInit() {
    this.app = this.sessionService.data.app;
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

  mouseLeave(nitem: any) {
    nitem.state = "inactive";
  }
  mouseOver(nitem: any) {
    nitem.state = "active";
  }  
}
