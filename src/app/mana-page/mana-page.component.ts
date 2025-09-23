import { SecurityService } from './../services/security.service';
import { Component, Input, OnChanges } from '@angular/core';
import { SafeUrl } from '@angular/platform-browser';
import { SessionService } from '../services/session.service';
import { ConstantService } from '../services/constant.service';
import { AuthService } from '../services/auth.service';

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
    private authService: AuthService,
    private sessionService: SessionService) { }

  async ngOnChanges() {
    //this.sessionService.setPageVisibleColumns(false, false, false, false, true, false, false, false, false, false);
    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true);
    let url = await this.getKidaUrl();
    window.open(url, "_blank");
    //this.safeUrl = this.securityService.getSafeUrl(url);
  }

  async getKidaUrl() {
    const encryptedData = await this.makeEncryptedLoginData(this.authService.user.ncode, this.constantService.mana.KIDA_APP_KEY, this.constantService.mana.KIDA_PUBLIC_KEY);
    const encryptedParam = encodeURIComponent(encryptedData);
    const loginUrl = `${this.constantService.mana.SERVER_URL}/api/user/remote/login/?data=${encryptedParam}`;
    return loginUrl;
  }

  async makeEncryptedLoginData(username: string, appKey: string, publicKey: string) {
    const payload = {
      username: username,
      app_key: appKey,
    };
    // const jsonData = JSON.stringify(payload);
    return await this.securityService.sha256Encrypt(payload, publicKey);
  }
}
