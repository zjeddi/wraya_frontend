import { Component, Input, OnChanges } from '@angular/core';
import { SafeHtml } from '@angular/platform-browser';
import { SecurityService } from '../../services/security.service';

@Component({
    selector: 'app-htm-box',
    imports: [],
    templateUrl: './htm-box.component.html',
    styleUrl: './htm-box.component.less'
})
export class HtmBoxComponent implements OnChanges {
  @Input() context: string = "";
  htmStr!: SafeHtml;

  constructor(private securityService: SecurityService) {}

  ngOnChanges() {
    this.htmStr = this.securityService.getSafeHtm(this.context);
  }
}
