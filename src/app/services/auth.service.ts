import { MenuService } from './menu.service';
import { ConstantService } from './constant.service';
import { SecurityService } from './security.service';
import { UtilService } from './util.service';
import { User } from '../models/user.model';
import { Injectable } from '@angular/core';
import { SessionService } from './session.service';
import { HttpGetData } from '../models/common/http-get-data.model';
import { HttpClient, HttpParams } from '@angular/common/http';
import { HttpResponseData } from '../models/common/http-response-data.model';
import { catchError } from 'rxjs';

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
  }

  
  async login(ucode: string, upass: string) {
    this.utilService.alertSuccess();
    this.authenticated = true;
  
    let httpData: HttpGetData = {
      url: this.getLoginUrl(ucode, upass),
      params: new HttpParams()
    };

    await this.httpClient.get<HttpResponseData>(httpData.url, httpData.params)
    .pipe(
      catchError(this.utilService.handleError)
    )
    .subscribe(
      response => {
        let udata = response.entity;
        const utype = udata.charAt(0);
        this.authenticated = true;
        
        if (utype === "S") {
            this.user.type = "S";
        } else if (utype === "P") {
            this.user.type = "SP";
            this.user.prefix = "ولی";
        }
 
        const userobj = JSON.parse(udata.substr(2));
        this.user.uname = ucode.trim();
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

        const tk = this.sessionService.data.config.id + ";" + this.sessionService.data.config.sid + ";" + this.user.type + ";" + this.securityService.encode_b64(this.user.scourse) + ";" + this.user.ssemester + ";" + this.user.sclass + ";" + this.user.ncode;
        this.user.token = this.securityService.encrypt(tk);

        if (this.user.token.length < (tk.length * 4)) {
            this.user.token = this.securityService.encrypt(tk);
        }

        this.menuService.setMenuDisablitySettings(this.user.control);
      }
    );
  }

  logout() {
    this.user = new User();
    this.authenticated = false;
  }

  getFullName() {
    let ret = this.user.name + " " + this.user.family;
    return ret;
  }

  private getLoginUrl(ucode: string, upass: string) {
    let tmp = this.sessionService.data.config.id + ";" + this.sessionService.data.config.tprefix + ";" + ucode + ";" + upass;
    var param = this.securityService.encrypt(tmp);

    return this.constantService.urls.authenticationUri + "?lprm=" + param;
  }
}