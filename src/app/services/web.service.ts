import { DeviceService } from './device.service';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { AuthService } from './auth.service';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.dev';
import { HttpGetData } from '../models/common/http-get-data.model';
import { HttpResponseData } from '../models/common/http-response-data.model';
import { catchError, retry } from 'rxjs';
import { UtilService } from './util.service';
import { JobApplication } from '../models/application/job-application.model';

@Injectable({
  providedIn: 'root'
})
export class WebService {
  constructor(private httpClient: HttpClient, 
    private authService: AuthService,
    private utilService: UtilService,
    private deviceService: DeviceService) { }

  private httpData(func: string, param1: string, val1: string, param2: string, val2: string): HttpGetData {
    const url = environment.apiPathRoot + "Api.aspx";
    const devParams: HttpParams = new HttpParams()
      .set("Function", func)
      .set("device", this.deviceService.deviceType)
      .set("screen", this.deviceService.screenMode)
      .set("wt", this.authService.user.token)
      .set(param1 ? param1: "a1", val1)
      .set(param2 ? param2: "a2", val2)

    const prodParams: HttpParams = new HttpParams()
      .set("Function", func)
      .set("device", this.deviceService.deviceType)
      .set("screen", this.deviceService.screenMode);
    
    const headers: HttpHeaders = new HttpHeaders().set("wt", this.authService.user.token);
    
    const devOptions = {params: devParams};
    const prodOptions = {params: prodParams, headers: headers};

    let ret: HttpGetData = {
      url: url,
      params: environment.production ? prodOptions : devOptions
    };

    return ret;
  }
  
  getData(httpData: HttpGetData, retryTimes: number = 0) {
    return this.httpClient.get<HttpResponseData>(httpData.url, httpData.params)
    .pipe(
      retry(retryTimes),
      catchError(this.utilService.handleError)
    );
  }
  
  postData(func: string, param1: string, val1: string, param2: string, val2: string, 
    formData: FormData, retryTimes: number = 0) {

    const url = environment.apiPathRoot + "Api.aspx";
    const devParams: HttpParams = new HttpParams()
      .set("Function", func)
      .set("device", this.deviceService.deviceType)
      .set("screen", this.deviceService.screenMode)
      .set("wt", this.authService.user.token)
      .set(param1 ? param1: "a1", val1)
      .set(param2 ? param2: "a2", val2)

    const prodParams: HttpParams = new HttpParams()
      .set("Function", func)
      .set("device", this.deviceService.deviceType)
      .set("screen", this.deviceService.screenMode);
    
    const headers: HttpHeaders = new HttpHeaders().set("wt", this.authService.user.token);
    
    const devOptions = {params: devParams};
    const prodOptions = {params: prodParams, headers: headers};
  
    return this.httpClient.post<any>(url, formData, environment.production ? prodOptions : devOptions)
    .pipe(
      retry(retryTimes),
      catchError(this.utilService.handleError)
    );
  }
  
  getBootStrapData() {
    let httpData = this.httpData("Bootstrap", "", "", "", "");
    return this.getData(httpData);
  }

  getContent(id: string) {
    let httpData = this.httpData("Content", "id", id, "", "");
    return this.getData(httpData);
  }

  getContents(type: string, page: number) {
    let httpData = this.httpData("Contents", "Group", type, "Page", page.toString());
    return this.getData(httpData);
  }

  getStaffList(type: string) {
    let httpData = this.httpData("Staff", "Stype", type, "", "");
    return this.getData(httpData);
  }

  getAlbumData(loadCat: number, category: string) {
    let httpData = this.httpData("Album", "Cat", category, "loadCat", loadCat.toString());
    return this.getData(httpData);
  }

  getExams(type: string) {
    let httpData = this.httpData("Exams", "EType", type, "", "");
    return this.getData(httpData);
  }

  getMessages() {
    let httpData = this.httpData("SMessages", "startId", "0", "", "");
    return this.getData(httpData);
  }

  getIntroduce(target: string) {
    let httpData = this.httpData("Introduce", "Target", target, "", "");
    return this.getData(httpData);
  }

  deleteMessage(msgId: number) {
    let httpData = this.httpData("DeleteMsg", "messageId", msgId.toString(), "", "");
    return this.getData(httpData);
  }

  getNoExercises() {
    let httpData = this.httpData("SNoExercise", "", "", "", "");
    return this.getData(httpData);
  }

  getKarbargs() {
    let httpData = this.httpData("SKarbarg", "", "", "", "");
    return this.getData(httpData);
  }

  getReports(type: string) {
    let httpData = this.httpData("S" + type, "", "", "", "");
    return this.getData(httpData);
  }

  getDisiplineReports(type: number) {
    let httpData = this.httpData("ListDiscipline", "CType", type.toString(), "", "");
    return this.getData(httpData);
  }

  getCalendar() {
    let httpData = this.httpData("SExeCalender", "", "", "", "");
    return this.getData(httpData);
  }

  postComment(op: string, name: string, email: string, mobile: string, message: string) {
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("mobile", mobile);
    formData.append("sid", "");
    formData.append("receiver", "Manager");
    formData.append("message", message);

    return this.postData(op, "", "", "", "", formData);
  }

  postJobApplication(japp: JobApplication) {
  }
}
