import { PersianNumberService } from 'ngx-persian';
import { ConstantService } from './constant.service';
import { DeviceService } from './device.service';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { AuthService } from './auth.service';
import { Inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpGetData } from '../models/common/http-get-data.model';
import { HttpResponseData } from '../models/common/http-response-data.model';
import { lastValueFrom } from 'rxjs';
import { retry, timeout } from 'rxjs';
import { JobApplication } from '../models/application/job-application.model';
import { ExamInfo } from '../models/exam/exam-info.model';
import { DOCUMENT } from '@angular/common';
import { RegisterApplication } from '../models/application/register-application.model';

@Injectable({
  providedIn: 'root'
})
export class WebService {
  constructor(@Inject(DOCUMENT) private document: Document, 
    private persianNumberService: PersianNumberService,
    private httpClient: HttpClient, 
    private authService: AuthService,
    private constantService: ConstantService,
    private deviceService: DeviceService) { }

  private processError(err: any) {
    if (err.error) {
        return err.error;
    } else if (err.message) {
      let errm = err.message.toString().toLowerCase();
      if (errm.includes("timeout")) {
        return {"entity": null, "message": this.constantService.messages.timeout};
      }
    } else {
      return {"entity": null, "message": this.constantService.messages.error};
    }
  }

  private httpData(func: string, param1: string = "", val1: string = "", 
    param2: string = "", val2: string = "", 
    param3: string = "", val3: string = "", 
    param4: string = "", val4: string = ""): HttpGetData {

    const url = environment.apiPathRoot + "Api.aspx";
    const params: HttpParams = new HttpParams()
      .set("Function", func)
      .set("device", this.deviceService.deviceType)
      .set("screen", this.deviceService.screenMode)
      .set("wt", this.authService.user.token)
      .set(param1 ? param1: "a1", val1)
      .set(param2 ? param2: "a2", val2)
      .set(param3 ? param3: "a3", val3)
      .set(param4 ? param4: "a3", val4)

   
    const headers: HttpHeaders = new HttpHeaders().set("wt", this.authService.user.token);
    
    const options = {params: params};

    let ret: HttpGetData = {
      url: url,
      params: options
    };

    return ret;
  }
  
  async getData(httpData: HttpGetData, retryTimes: number = 0) {
    try {
      return await lastValueFrom(
        this.httpClient.get<HttpResponseData>(httpData.url, httpData.params)
        .pipe(timeout(this.constantService.timeouts.generalGet))
        .pipe(retry(retryTimes))
      )
    }
    catch(error: any) {
      return this.processError(error);
    }
  }
  
  async postData(func: string, param1: string, val1: string, param2: string, val2: string, 
    formData: FormData, retryTimes: number = 0) {

    const url = environment.apiPathRoot + "Api.aspx";
    const params: HttpParams = new HttpParams()
      .set("Function", func)
      .set("device", this.deviceService.deviceType)
      .set("screen", this.deviceService.screenMode)
      .set("wt", this.authService.user.token)
      .set(param1 ? param1: "a1", val1)
      .set(param2 ? param2: "a2", val2)

    const headers: HttpHeaders = new HttpHeaders().set("wt", this.authService.user.token);
    
    const options = {params: params};
  
    try {
      return await lastValueFrom(
        this.httpClient.post<any>(url, formData, options)
        .pipe(timeout(this.constantService.timeouts.generalPost))
        .pipe(retry(retryTimes))
      )
    }
    catch(error: any) {
      return this.processError(error);
    }
  }
  
  async getBootStrapData() {
    let httpData = this.httpData("Bootstrap");
    return this.getData(httpData);
  }

  async getContent(tid: string, id: string) {
    tid = (tid === "-") ? "" : tid;
    let op = (tid) ? "TContent" : "Content";
    let httpData = this.httpData(op, "TID", tid, "id", id);
    return this.getData(httpData);
  }

  async getContents(type: string, page: number) {
    let httpData = this.httpData("Contents", "Group", type, "Page", page.toString());
    return this.getData(httpData);
  }

  async getStaffList(type: string) {
    let httpData = this.httpData("Staff", "Stype", type);
    return this.getData(httpData);
  }

  async getAlbumData(category: string) {
    let httpData = this.httpData("Album", "Cat", category, "");
    return this.getData(httpData);
  }

  async getExams(type: string) {
    let httpData = this.httpData("Exams", "EType", type);
    return this.getData(httpData);
  }

  async getMessages() {
    let httpData = this.httpData("SMessages", "startId", "0");
    return this.getData(httpData);
  }

  async deleteMessage(msgId: number) {
    let httpData = this.httpData("DeleteMsg", "messageId", msgId.toString());
    return this.getData(httpData);
  }

  async getIntroduce(target: string) {
    let httpData = this.httpData("Introduce", "Target", target);
    return this.getData(httpData);
  }

  async getNoExercises() {
    let httpData = this.httpData("SNoExercise");
    return this.getData(httpData);
  }

  async getKarbargs() {
    let httpData = this.httpData("SKarbarg");
    return this.getData(httpData);
  }

  async getReports(type: string) {
    let httpData = this.httpData("S" + type);
    return this.getData(httpData);
  }

  async getReportFile(setReportView: string, type: string, file: string, all: string) {
    let httpData = this.httpData("GetReportFile", "setReportView", setReportView, "RID", type + "___" + file + "___" + all);
    return this.getData(httpData);

  }

  async getTikReaderReports() {
    let httpData = this.httpData("listTikReaderAnswers");
    return this.getData(httpData);
  }

  async getDisiplineReports(type: string) {
    let httpData = this.httpData("ListDiscipline", "CType", type);
    return this.getData(httpData);
  }

  async getCalendar() {
    let httpData = this.httpData("SExeCalender");
    return this.getData(httpData);
  }

  async getExam(id: string) {
    let httpData = this.httpData("TestExam", "EID", id);
    return this.getData(httpData);
  }

  async getLibItems(type: string, cat: string, search: string, page: any) {
    let httpData = this.httpData(type, "Cat", cat, "Search", search, "Page", page);
    return this.getData(httpData);
  }

  async sendVote(id: string, answer: string, uname: string) {
    let httpData = this.httpData("Vote", "id", id, "answer", answer, "UName", uname);
    return this.getData(httpData);
  }

  async getVoteResult(id: string) {
    let httpData = this.httpData("VoteResult", "id", id);
    return this.getData(httpData);
  }

  async getEnsue(code: string, type: string) {
    let httpData = this.httpData("Ensue", "id", code, "Type", type);
    return this.getData(httpData);
  }

  async getFoodReserve() {
    let httpData = this.httpData("GetFoodReserve");
    return this.getData(httpData);
  }

  async getTransactionsData() {
    let httpData = this.httpData("Transactions");
    return this.getData(httpData);
  }

  async getGroupData(tid: string) {
    let httpData = this.httpData("GroupBootstrap", "TID", tid);
    return this.getData(httpData);
  }

  async getGroupLinks(tid: string, group: string) {
    let httpData = this.httpData("TCoolLinks", "TID", tid, "coolLinkGroup", group);
    return this.getData(httpData);
  }

  async getGroupContents(tid: string, tindex: number, group: string, page: number) {
    let httpData = this.httpData("TContents", "TID", tid, "tindx", tindex.toString(), "contentGroup", group, "Page", page.toString());
    return this.getData(httpData);
  }

  async getGroupAlbum(tid: string, egroup: string) {
    let httpData = this.httpData("TAlbum", "TID", tid, "albumGroup", egroup);
    return this.getData(httpData);
  }

  async getPaymentLink(type: string, amount: number, ncode: string) {
    let formData = new FormData();
    formData.append("type", type);
    formData.append("amount", amount.toString());
    formData.append("ncode", ncode);

    return this.postData("PaymentLink", "", "", "", "", formData);
  }

  async postComment(op: string, tid: string, name: string, email: string, mobile: string, message: string) {
    if (tid) {
      tid = (tid === "-") ? "" : tid;
    } else {
      tid = "";
    }

    if (!op) {
      op = "contact";
    }
    let formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("mobile", this.persianNumberService.toEnglish(mobile));
    formData.append("sid", "");
    formData.append("receiver", "Manager");
    formData.append("message", message);

    return this.postData(op, "TID", tid, "", "", formData);
  }

  async postExamAnswers(exam: ExamInfo, answer: string) {
    let formData = new FormData();
    formData.append("examId", exam.examId);
    formData.append("startTime", exam.start);

    formData.append("answer", answer);

    return this.postData("SubmitExamAnswers", "", "", "", "", formData);
  }

  async postDExamAnswers(exam: ExamInfo, resourceUri: string) {
    let formData = new FormData();
    formData.append("examId", exam.examId);
    formData.append("startTime", exam.start);

    let htm = "";
    let hasAnswer = false;
    
    if (exam.answerimage1) {
      hasAnswer = true;
      let img: HTMLImageElement = <HTMLImageElement>this.document.getElementById("uploadedimage1");
      let w = img.naturalWidth;
      let h = img.naturalHeight;
      htm += "<div class='Wrapper'><div class='ReplyContainer' id='img_container1' width='" + (w + 100) + "' height='" + h + "'><img class='ReplyImage' id='img1' src='" + exam.answerimage1 + "' /><canvas class='ReplyCanvas' id='img_canvas1' width='" + w + "' height='" + h + "' drawing></canvas></div></div>";
    }
    if (exam.answerimage2) {
      hasAnswer = true;
      let img: HTMLImageElement = <HTMLImageElement>this.document.getElementById("uploadedimage2");
      let w = img.naturalWidth;
      let h = img.naturalHeight;
      htm += "<div class='Wrapper'><div class='ReplyContainer' id='img_container2' width='" + (w + 100) + "' height='" + h + "'><img class='ReplyImage' id='img2' src='" + exam.answerimage2 + "' /><canvas class='ReplyCanvas' id='img_canvas2' width='" + w + "' height='" + h + "' drawing></canvas></div></div>";
    }
    if (exam.answerimage3) {
      hasAnswer = true;
      let img: HTMLImageElement = <HTMLImageElement>this.document.getElementById("uploadedimage3");
      let w = img.naturalWidth;
      let h = img.naturalHeight;
      htm += "<div class='Wrapper'><div class='ReplyContainer' id='img_container3' width='" + (w + 100) + "' height='" + h + "'><img class='ReplyImage' id='img3' src='" + exam.answerimage3 + "' /><canvas class='ReplyCanvas' id='img_canvas3' width='" + w + "' height='" + h + "' drawing></canvas></div></div>";
    }
    if (exam.answerimage4) {
      hasAnswer = true;
      let img: HTMLImageElement = <HTMLImageElement>this.document.getElementById("uploadedimage4");
      let w = img.naturalWidth;
      let h = img.naturalHeight;
      htm += "<div class='Wrapper'><div class='ReplyContainer' id='img_container4' width='" + (w + 100) + "' height='" + h + "'><img class='ReplyImage' id='img4' src='" + exam.answerimage4 + "' /><canvas class='ReplyCanvas' id='img_canvas4' width='" + w + "' height='" + h + "' drawing></canvas></div></div>";
    }
    if (exam.answerimage5) {
      hasAnswer = true;
      let img: HTMLImageElement = <HTMLImageElement>this.document.getElementById("uploadedimage5");
      let w = img.naturalWidth;
      let h = img.naturalHeight;
      htm += "<div class='Wrapper'><div class='ReplyContainer' id='img_container5' width='" + (w + 100) + "' height='" + h + "'><img class='ReplyImage' id='img5' src='" + exam.answerimage5 + "' /><canvas class='ReplyCanvas' id='img_canvas5' width='" + w + "' height='" + h + "' drawing></canvas></div></div>";
    }
    if (exam.answerimage6) {
      hasAnswer = true;
      let img: HTMLImageElement = <HTMLImageElement>this.document.getElementById("uploadedimage6");
      let w = img.naturalWidth;
      let h = img.naturalHeight;
      htm += "<div class='Wrapper'><div class='ReplyContainer' id='img_container6' width='" + (w + 100) + "' height='" + h + "'><img class='ReplyImage' id='img6' src='" + exam.answerimage6 + "' /><canvas class='ReplyCanvas' id='img_canvas6' width='" + w + "' height='" + h + "' drawing></canvas></div></div>";
    }
    if (exam.answerimage7) {
      hasAnswer = true;
      let img: HTMLImageElement = <HTMLImageElement>this.document.getElementById("uploadedimage7");
      let w = img.naturalWidth;
      let h = img.naturalHeight;
      htm += "<div class='Wrapper'><div class='ReplyContainer' id='img_container7' width='" + (w + 100) + "' height='" + h + "'><img class='ReplyImage' id='img7' src='" + exam.answerimage7 + "' /><canvas class='ReplyCanvas' id='img_canvas7' width='" + w + "' height='" + h + "' drawing></canvas></div></div>";
    }
    if (exam.answerimage8) {
      hasAnswer = true;
      let img: HTMLImageElement = <HTMLImageElement>this.document.getElementById("uploadedimage8");
      let w = img.naturalWidth;
      let h = img.naturalHeight;
      htm += "<div class='Wrapper'><div class='ReplyContainer' id='img_container8' width='" + (w + 100) + "' height='" + h + "'><img class='ReplyImage' id='img8' src='" + exam.answerimage8 + "' /><canvas class='ReplyCanvas' id='img_canvas8' width='" + w + "' height='" + h + "' drawing></canvas></div></div>";
    }

    if (!hasAnswer) {
      htm += "<div class='NoResponseContainer'>به هيچ سوالی، پاسخی داده نشده است</div>";
    }

    formData.append("answer", htm);

    return this.postData("SubmitDExamAnswers", "", "", "", "", formData);
  }

  async postJobApplication(japp: JobApplication, setting: number) {
    let formData = new FormData();
    const entries = Object.entries(japp);
    entries.forEach(([key, value]) => {
      if (key === "bdate") {
        formData.append(key, this.persianNumberService.toEnglish(value));
      } else {
        formData.append(key, value);
      }
    });
      
    return this.postData("JobApplication", "JAppSetting", setting.toString(), "", "", formData);
  }

  async postRegisterApplication(reg: RegisterApplication, file: File, setting: number, op: string) {
    let formData = new FormData();
    if (file) {
      formData.append("document", file);
    }
    const entries = Object.entries(reg);
    entries.forEach(([key, value]) => {
      if (key === "bdate" || key === "fbdate" || key === "fbdate" || key === "regdate") {
        try
        {
          formData.append(key, this.persianNumberService.toEnglish(value));
        }
        catch (ex)
        {
          formData.append(key, value);
        }
      } else {
        formData.append(key, value);
      }
    });
      
    for (let i = 0; i < reg.grades.length; i++) {
      formData.append("lesson" + i, reg.grades[i]);
    }

    return this.postData("Register", "setting", setting.toString(), "op", op, formData);
  }

  async changePass(oldPass: string, newPass: string) {
    let formData = new FormData();
    formData.append("prm1", this.persianNumberService.toEnglish(oldPass));
    formData.append("prm2", newPass);
    return this.postData("ChangePass", "", "", "", "", formData);
  }

  async postFoodReserve(rsvList: string, foodSetting: string, updateCredit: boolean, credit: number) {
    let formData = new FormData();
    formData.append("reserveList", rsvList);
    formData.append("foodSetting", foodSetting);
    formData.append("credit", credit.toString());
    formData.append("updateCredit", updateCredit ? "true" : "false");
    return this.postData("SubmitFoodReserve", "", "", "", "", formData);
  }

  async showForm(formId: string) {
    let httpData = this.httpData("showForm", "formId", formId, "", "");
    return this.getData(httpData);
  }

  async postFormData(formId: string, formXml: string, mobileNums: string[], smsConfirmMessage: string, files: any[], uniqFieldIndex: number, uniqFieldValue: string) {
    let formData = new FormData();
    let filenames = [];
    if (files.length > 0) {   
      for (let i = 0; i < files.length; i++) {
        formData.append(files[i].name, files[i].file);
        filenames.push(files[i].name);
      }
    }
    formData.append("filenames", JSON.stringify(filenames));
    formData.append("formXml", formXml);
    formData.append("smsConfirmMessage", smsConfirmMessage);
    formData.append("uniqIndex", uniqFieldIndex.toString());
    formData.append("uniqVal", uniqFieldValue);
    formData.append("mobileNums", JSON.stringify(mobileNums));
    return this.postData("submitForm", "formId", formId, "", "", formData);
  }
}
