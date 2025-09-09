import { Component } from '@angular/core';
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
export class ManaPageComponent {
  safeUrl!: SafeUrl;

  constructor (private securityService: SecurityService,
    private constantService: ConstantService,
    private sessionService: SessionService) { }


  ngOnChanges() {
    this.sessionService.setPageVisibleColumns(true, false, false, true, false, false, true);
    let url = "";
    url = this.constantService.urls.manaUrl;
    this.safeUrl = this.securityService.getSafeUrl(url);
  }
}
