import { CacheService } from './cache.service';
import { MenuService } from './menu.service';
import { ConstantService } from './constant.service';
import { SecurityService } from './security.service';
import { User } from '../models/user.model';
import { Injectable } from '@angular/core';
import { SessionService } from './session.service';
import { HttpClient } from '@angular/common/http';
import { timeout } from 'rxjs';
import { lastValueFrom } from 'rxjs';
import { Counter } from '../models/counter.model';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})

export class AuthService {
  public user: User = new User();
  public authenticated: boolean = false;

  constructor(private router: Router,
    private httpClient: HttpClient,
    private cacheService: CacheService,
    private securityService: SecurityService, 
    private sessionService: SessionService,
    private constantService: ConstantService,
    private menuService: MenuService) { }

  async getLoginInfo(ucode: string, upass: string) {
    try {
      const url = this.getLoginUrl(ucode, upass);

      return await lastValueFrom(
        this.httpClient.get<string>(url)
        .pipe(timeout(this.constantService.timeouts.authentication))
      )
    }
    catch(error: any) {
      return error;
    }
  }
  
  async login(ucode: string, upass: string): Promise<boolean> {
    const response = await this.getLoginInfo(ucode, upass);
    if (response) {
        let userobj: any = response;
        
        if (userobj && userobj.info && userobj.info.name) {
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
          this.user.debtcredit.credit = userobj.info.debtcredit.credit;
          this.user.debtcredit.tuition = userobj.info.debtcredit.tuition;
          this.user.debtcredit.transport = userobj.info.debtcredit.transport;
          this.user.bills = userobj.info.bills;
          this.user.cheques = userobj.info.cheques;

          this.setToken();

          this.menuService.setMenuDisablitySettings(this.user.control);

          this.cacheService.setAuthData(this.user);
          return true;
        }
    }
  
    return false;
  }

  setToken() {
    const tk = this.sessionService.data.config.id + ";" + this.user.uname + ";" + this.user.type + ";" + this.securityService.encode_b64(this.user.scourse) + ";" + this.user.ssemester + ";" + this.user.sclass + ";" + this.user.ncode;
    this.user.token = this.securityService.encrypt(tk);
    if (this.user.token.length < (tk.length * 4)) {
      this.user.token = this.securityService.encrypt(tk);
    }
  }

  loadUser(userInfo: string) {
    userInfo = userInfo.replace("_", "/").replace("-", "+");
    let uinfo = this.securityService.decode_b64(userInfo).split(';');

    this.authenticated = true;
    this.sessionService.data.config.id = parseInt(uinfo[0]);
    this.user.uname = uinfo[1];
    this.user.pass = uinfo[2];
    this.user.name = uinfo[3];
    this.user.family = uinfo[4];
    this.user.ncode = uinfo[5];
    this.user.scourse = uinfo[6];
    this.user.ssemester = uinfo[7];
    this.user.sclass = uinfo[8];
    this.user.control = parseInt(uinfo[9]);
    this.setToken();
    this.cacheService.setAuthData(this.user);

    const ncounters = parseInt(uinfo[10]);
    this.sessionService.loadAppData(ncounters);
  }

  loadCounters(countersObj: any) {
    let messages: Counter = countersObj.messages;
    let exams: Counter = countersObj.exams;
    let dexams: Counter = countersObj.dexams;
    let homeworks: Counter = countersObj.homeworks;
    let votes: Counter = countersObj.votes;
    let karbargs: Counter = countersObj.karbargs;
    let yreports: Counter = countersObj.yreports;
    let mreports: Counter = countersObj.mreports;
    let mtreports: Counter = countersObj.mtreports;
    let preports: Counter = countersObj.preports;
    let ptreports: Counter = countersObj.ptreports;
    let dreports: Counter = countersObj.dreports;
    let pdreports: Counter = countersObj.pdreports;
    let noexercises: Counter = countersObj.noexercises;
    let absences: Counter = countersObj.absences;
    let latenesses: Counter = countersObj.latenesses;
    let applauses: Counter = countersObj.applauses;
    let diciplinaris: Counter = countersObj.diciplinaris;
    let outests: Counter = countersObj.outests;
  }

  logout() {
    this.user = new User();
    this.authenticated = false;
    this.cacheService.setAuthData(this.user);
    this.router.navigate(['/firstpage']);
  }

  getFullName() {
    const ret = this.user.name + " " + this.user.family;
    return ret;
  }

  private getLoginUrl(ucode: string, upass: string): string {
    const tmp = this.sessionService.data.config.id + ";" + this.sessionService.data.config.tp + ";" + ucode + ";" + upass;
    const param = this.securityService.encrypt(tmp);

    return this.constantService.urls.authenticationUri + "?lprm1=" + param;
  }
}