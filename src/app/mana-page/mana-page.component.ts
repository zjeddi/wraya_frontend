import { Component, Input, OnChanges } from '@angular/core';
import { SafeUrl } from '@angular/platform-browser';
import { SecurityService } from '../services/security.service';
import { ConstantService } from '../services/constant.service';
import { SessionService } from '../services/session.service';

@Component({
  selector: 'app-mana-page',
  imports: [],
  templateUrl: './mana-page.component.html',
  styleUrl: './mana-page.component.less'
})
export class ManaPageComponent implements OnChanges {
  safeUrl!: SafeUrl;
  @Input() page!: string;

  constructor (private securityService: SecurityService,
    private constantService: ConstantService,
    private sessionService: SessionService) { }

  ngOnChanges() {
    this.sessionService.setPageVisibleColumns(false, false, false, false, true, false, false, false, false, false);
    let url = "";
    url = this.constantService.urls.manaUrl;
    this.safeUrl = this.securityService.getSafeUrl(url);
  }
}
