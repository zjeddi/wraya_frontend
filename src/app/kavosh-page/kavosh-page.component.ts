import { Component, OnInit } from '@angular/core';
import { SafeUrl } from '@angular/platform-browser';
import { SecurityService } from '../services/security.service';
import { ConstantService } from '../services/constant.service';
import { AuthService } from '../services/auth.service';
import { SessionService } from '../services/session.service';
import { SandcatToken } from '../models/sandcat-token.model';

@Component({
  selector: 'kavosh-page',
  imports: [],
  templateUrl: './kavosh-page.component.html',
  styleUrl: './kavosh-page.component.css'
})
export class KavoshPageComponent implements OnInit {
  safeUrl!: SafeUrl;

  constructor (private securityService: SecurityService,
    private constantService: ConstantService,
    private authService: AuthService,
    private sessionService: SessionService) { }

  async ngOnInit() {
    this.sessionService.setPageVisibleColumns(false,  false, false, false, true, false, false, false, false, false);
    const token = new SandcatToken();
    token.role = "Student";
    token.uid = this.authService.user.ncode;
    token.sid = this.sessionService.data.config.sid;
    const date = new Date();
    date.setFullYear(date.getFullYear() + 1);
    token.expires = date.toISOString();
    const jwt = this.securityService.encodeSandcatToken(token);

    this.safeUrl = this.securityService.getSafeUrl(this.constantService.SANDCAT_URL + "?wt=" + jwt);
  }
}
