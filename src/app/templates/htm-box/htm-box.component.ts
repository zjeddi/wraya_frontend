import { Component, Input, OnChanges } from '@angular/core';
import { SafeHtml } from '@angular/platform-browser';
import { SecurityService } from '../../services/security.service';

@Component({
  selector: 'app-htm-box',
  standalone: true,
  imports: [],
  templateUrl: './htm-box.component.html',
  styles: ``
})
export class HtmBoxComponent implements OnChanges {
  @Input() context: string = "";
  htmStr!: SafeHtml;

  constructor(private securityService: SecurityService) {}

  ngOnChanges() {
    this.htmStr = this.securityService.getSafeHtm(this.context);
  }
}
