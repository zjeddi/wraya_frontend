import { SessionService } from './../services/session.service';
import { ConstantService } from './../services/constant.service';
import { SecurityService } from './../services/security.service';
import { Component, OnInit } from '@angular/core';
import { SafeUrl } from '@angular/platform-browser';
import { AuthService } from '../services/auth.service';
import { SandcatToken } from '../models/sandcat-token.model';

@Component({
  selector: 'sandcat-page',
  imports: [],
  templateUrl: './sandcat-page.component.html',
  styleUrl: './sandcat-page.component.css'
})
export class SandcatPageComponent implements OnInit {

  jwt: string = "";
  sandcatUrl!: SafeUrl;

  constructor(private constantService: ConstantService,
    private authService: AuthService,
    private sessionService: SessionService,
    private securityService: SecurityService) { }

  ngOnInit() {
    const token = new SandcatToken();
    token.role = "Student";
    token.uid = this.authService.user.ncode;
    token.sid = this.sessionService.data.config.sid;
    const date = new Date();
    date.setFullYear(date.getFullYear() + 1);
    token.expires = date.toISOString();
    this.jwt = this.securityService.encodeSandcatToken(token);

    this.sandcatUrl = this.securityService.getSafeUrl(this.constantService.SANDCAT_URL + "?wt=" + this.jwt);
  }
}
