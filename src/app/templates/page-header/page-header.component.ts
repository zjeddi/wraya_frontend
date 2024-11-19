import { HeaderService } from '../../services/header.service';
import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-page-header',
    standalone: true,
    templateUrl: './page-header.component.html',
    styles: ``,
    imports: [CommonModule]
})
export class PageHeaderComponent {
  @Input() headerText: string = "";
  @Input() group: boolean = false;
  headerTextLogo: string = "";
  @Input() slides: Array<string> = [];

  constructor(private headerService: HeaderService) {}

  ngAfterViewInit() {
    this.headerTextLogo = this.headerService.getHeaderLogo(this.headerText, this.group);
  }
}
