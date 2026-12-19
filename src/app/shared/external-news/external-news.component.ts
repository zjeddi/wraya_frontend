import { ExternalNewsItem } from '../../models/news/external-news-item.model';
import { Component, Input, OnChanges } from '@angular/core';
import { ConstantService } from '../../services/constant.service';

@Component({
    selector: 'external-news',
    imports: [],
    templateUrl: './external-news.component.html',
    styleUrl: './external-news.component.css'
})
export class ExternalNewsComponent implements OnChanges {

  @Input() type: string = "";
  @Input() news: Array<ExternalNewsItem> = [];
  @Input() icon: boolean = true;
  @Input() title: boolean = true;

  constructor(private constantService: ConstantService) { }

  getTitle(): string {
    if (this.type === "kidNews") return "خبرهای کودک و نوجوان";
    else if (this.type === "quranNews") return "خبرهای قرآنی";
    else if (this.type === "eduNews") return "خبرهای آموز و پرورش";
    else if (this.type === "foodNews") return "خبرهای تغذيه و آشپزی";
    else if (this.type === "itNews") return "خبرهای دنيای فن آوری";
    else if (this.type === "healthNews") return "خبرهای پزشکی و سلامت";
    else if (this.type === "sportNews") return "خبرهای ورزشی";
    else if (this.type === "sanjeshNews") return "خبرهای سازمان سنجش";
    else if (this.type === "studentresearchNews") return "پژوهشهای دانش آموزی";
    else if (this.type === "artNews") return "خبرهای هنری";
    return "اخبار روز";
  }

  getLogoUrl(): string {  
    return this.constantService.urls.resourceUri + "/Tools/" + this.type + ".webp";
  }  

  ngOnChanges() {
    if (!this.icon) {
      this.news = this.news.slice(0, 5);
    }
  }
}
