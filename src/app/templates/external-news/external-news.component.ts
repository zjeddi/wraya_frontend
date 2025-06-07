import { ExternalNewsItem } from '../../models/news/external-news-item.model';
import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges } from '@angular/core';
import { ConstantService } from '../../services/constant.service';

@Component({
    selector: 'app-external-news',
    imports: [CommonModule],
    templateUrl: './external-news.component.html',
    styleUrl: './external-news.component.less'
})
export class ExternalNewsComponent implements OnChanges {

  @Input() type: string = "";
  @Input() news: Array<ExternalNewsItem> = [];
  @Input() icon: boolean = false;

  constructor(private constantService: ConstantService) { }

  getLogoUrl(): string {  
    return this.constantService.urls.resourceUri + "/Tools/" + this.type + ".webp";
  }  

  ngOnChanges() {
    if (this.icon) {
      this.news = this.news.slice(0, 5);
    }
  }
}
