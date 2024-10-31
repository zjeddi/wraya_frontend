import { MenuService } from './menu.service';
import { ConstantService } from './constant.service';
import { SecurityService } from './security.service';
import { UtilService } from './util.service';
import { User } from '../models/user.model';
import { Injectable } from '@angular/core';
import { SessionService } from './session.service';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class AuthService {

  public user: User = new User();
  public authenticated: boolean = false;

  constructor(private httpClient: HttpClient,
    private utilService: UtilService, 
    private securityService: SecurityService, 
    private sessionService: SessionService,
    private constantService: ConstantService,
    private menuService: MenuService) { }

  changePass(oldPass: string, newPass: string) {
    if (this.securityService.strength(newPass) === 0) {
    }
    else {
        const opass = this.securityService.encrypt(oldPass);
        const npass = this.securityService.encrypt(newPass);
        const fdata = { "oldPass": opass, "newPass": npass };
        const furl =  this.getPassUrl(opass, npass);
    }
  }

  getLoginInfo(ucode: string, upass: string) {
    const url = this.getLoginUrl(ucode, upass);

    return this.httpClient.get<string>(url)
    .pipe(
      catchError((error: HttpErrorResponse) => 
        throwError(error))
    );
  }
  
  async login(ucode: string, upass: string): Promise<boolean> {
    await this.getLoginInfo(ucode, upass).subscribe(
      response => {
        let userobj: any = response;
        
        if (userobj && userobj.info.id > 0) {
          this.authenticated = true;
          this.user.type = "S";
          this.user.uname = ucode.trim();
          this.user.pass = upass;
          this.user.id = userobj.info.id;
          this.user.control = userobj.info.control;
          this.user.ncode = userobj.info.ncode;
          this.user.name = userobj.info.name;
          this.user.family = userobj.info.family;
          this.user.scourse = userobj.info.scourse;
          this.user.ssemester = userobj.info.ssemester;
          this.user.sclass = userobj.info.sclass;
          this.user.img = userobj.info.image;
          if (!this.user.img) {
              this.user.img = this.constantService.images.emptyImage;
          } else {
              this.user.img = "data:image/jpeg;base64," + this.user.img;
          }

          const tk = this.sessionService.data.config.id + ";" + this.user.uname + ";" + this.user.type + ";" + this.securityService.encode_b64(this.user.scourse) + ";" + this.user.ssemester + ";" + this.user.sclass + ";" + this.user.ncode;
          this.user.token = this.securityService.encrypt(tk);

          if (this.user.token.length < (tk.length * 4)) {
              this.user.token = this.securityService.encrypt(tk);
          }

          this.menuService.setMenuDisablitySettings(this.user.control);

          const greeting = this.user.name + " " + this.user.family + " خوش آمديد";
          this.utilService.modalAlert(greeting, "success", false);
          return true;
        } else {
          this.utilService.modalAlert(this.constantService.messages.wrongLogin, "danger", false);
        }
        return false;
      }
    );
    return false;
  }

  logout() {
    this.user = new User();
    this.authenticated = false;
  }

  getFullName() {
    let ret = this.user.name + " " + this.user.family;
    return ret;
  }

  private getLoginUrl(ucode: string, upass: string): string {
    let tmp = this.sessionService.data.config.id + ";" + this.sessionService.data.config.tprefix + ";" + ucode + ";" + upass;
    var param = this.securityService.encrypt(tmp);

    return this.constantService.urls.authenticationUri + "?lprm1=" + param;
  }

  private getPassUrl(ucode: string, upass: string): string {

    return "";
  }
}