import { ExternalNewsItem } from '../../models/news/external-news-item.model';
import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ConstantService } from '../../services/constant.service';

@Component({
  selector: 'app-external-news',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './external-news.component.html',
  styles: ``
})
export class ExternalNewsComponent {

  @Input() scroll: boolean = false;
  @Input() type: string = "";
  @Input() news: Array<ExternalNewsItem> = [];

  constructor(private constantService: ConstantService) { }

  getLogoUrl(): string {  
    return this.constantService.urls.resourceUri + "/Tools/" + this.type + ".png";
  }  
}
