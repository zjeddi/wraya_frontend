import { SecurityService } from './security.service';
import { environment } from '../../environments/environment.dev';
import { ConstantService } from './constant.service';
import { Injectable, inject } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { HttpErrorResponse } from '@angular/common/http';
import { throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class UtilService {
  private modalService = inject(NgbModal);
  
  constructor(private constantService: ConstantService,
    private securityService: SecurityService) { }

  public handleError(error: HttpErrorResponse) {
      return throwError(() => this.alertError());
  }
  
  modalAlert(message: string, type: string, confirm: boolean) {
    let icon = "";
    if (type === "success") icon = "<span style='font-size:30px' class='glyphicon glyphicon-ok'>&nbsp;</span>";
    else if (type === "warning") icon = "<span style='font-size:30px' class='glyphicon glyphicon-warning-sign'>&nbsp;</span>";
    else if (type === "info") icon = "<span style='font-size:30px' class='glyphicon glyphicon-info-sign'>&nbsp;</span>";
    else if (type === "danger") icon = "<span style='font-size:30px' class='glyphicon glyphicon-warning-sign'>&nbsp;</span>";
    let modalHtml = "<div class='modal-header'><button type='button' class='btn-close' aria-describedby='modal-title'	(click)=\"modal.dismiss('Cross click')\"></button>";
		modalHtml += "<div class='modal-body'><div style='margin:10px; font-size:larger' class='text-" + type + "'>" + icon + message + "</div></div>";
    if (confirm) {
  		modalHtml += "<div class='modal-footer'>";
			modalHtml += "<button type='button' ngbAutofocus class='btn btn-danger' (click)=\"modal.close('Ok click')\">Ok</button>";
			modalHtml += "<button type='button' class='btn btn-outline-secondary' (click)=\"modal.dismiss('cancel click')\">Cancel</button>";
  		modalHtml += "</div>";
    } else {
      modalHtml += "<div class='modal-footer'>";
			modalHtml += "<button type='button' ngbAutofocus class='btn btn-danger' (click)=\"modal.close('Ok click')\">Ok</button>";
  		modalHtml += "</div>";
    }
    modalHtml += "</div>";

    this.modalService.open(modalHtml, { centered: true });
  };

  alertSuccess() {
    this.modalAlert(this.constantService.messages.success, "success", false);
  };

  alertSuccessMessage() {
    this.modalAlert(this.constantService.messages.successMsg, "success", false);
  };

  alertSuccessDelete() {
    this.modalAlert(this.constantService.messages.successDelete, "success", false);
  };

  alertError() {
    this.modalAlert(this.constantService.messages.error, "danger", false);
  };

  alertIncompleteForm() {
    this.modalAlert(this.constantService.messages.incompleteForm, "danger", false);
  };

  alertCaptchaError() {
    this.modalAlert(this.constantService.messages.captchaError, "danger", false);
  };

  confirm() {
    return (confirm("آيا مطمئن هستيد؟"));
  };

  getXmlNodeValue(xml: XMLDocument, node: string) {
    var ret: string = "";
    try {
      ret = xml.getElementsByTagName(node)[0].childNodes[0].nodeValue!;
    } catch {
      ret = "";
    }
    return ret;
  };

  getFilePath(fpath: string) {
    return environment.apiPathRoot + fpath;
  }

  getAttachmentIcon(fname: string) {
    if (fname) {
        let flowercase: string = fname.toLowerCase();
        if (flowercase.indexOf(".doc") > 0) {
            return this.constantService.images.docIcon;
        }
        else if (flowercase.indexOf(".pdf") > 0) {
            return this.constantService.images.pdfIcon;
        }
        if (flowercase.indexOf(".zip") > 0) {
            return this.constantService.images.zipIcon;
        }
        if (flowercase.indexOf(".xls") > 0) {
            return this.constantService.images.xlsIcon;
        }
        if (flowercase.indexOf(".swf") > 0) {
            return this.constantService.images.swfIcon;
        }
        if (flowercase.indexOf(".avi") > 0 || flowercase.indexOf(".mp4") > 0 || flowercase.indexOf(".mpg") > 0) {
            return this.constantService.images.aviIcon;
        }
        if (flowercase.indexOf(".mp3") > 0) {
            return this.constantService.images.mp3Icon;
        }
    }
    return "";
  }

  getFileExtension(fname: string) {
    let file_name_array = fname.split(".");
    let fextension: string = file_name_array[file_name_array.length - 1];
    return fextension.toLowerCase();
  }

  getThumbnail(thumbnail: string, decode: boolean) {
    if (thumbnail) {
        if (thumbnail.length < 20) {
            thumbnail = this.constantService.urls.newsLogoUri + (decode ? this.securityService.decode_b64(thumbnail) : thumbnail) + ".png";
        }
        else {
            thumbnail = "data:image/jpg;base64," + thumbnail;
        }
    }
    else {
        thumbnail = this.constantService.images.noThumbnail;
    }
    return thumbnail;
  }

  isValiFile(fname: string, validExtensions: Array<string>) {
    if (!validExtensions) return true;
    let fextension: string = this.getFileExtension(fname);
    return (validExtensions.indexOf(fextension) >= 0);
  };

  getTitle(param: string) {
    if (param === "TT") return "کادر آموزشی";
    else if (param === "TO") return "کادر اداری";
    else if (param === "TR") return "کادر پژوهشی";
    else if (param === "TH") return "هيات امنا";
    else if (param === "P") return "انجمن اوليا مربيان";
    else if (param === "FPNews") return "خبرها";
    else if (param === "Honour") return "دستاوردها";
    else if (param === "FoghBarnaameh") return "فعاليتهای فوق برنامه";
    else if (param === "PNews") return "خبـرهای انجمن اوليا مربيان";

    return "";
  };

  numToCount(num: string) {
    if (num === "1") return "اول";
    else if (num === "2") return "دوم";
    else if (num === "3") return "سوم";
    else if (num === "4") return "چهارم";
    else if (num === "5") return "پنجم";
    else if (num === "6") return "ششم";
    else if (num === "7") return "هفتم";
    else if (num === "8") return "هشتم";
    else if (num === "9") return "نهم";
    else if (num === "10") return "دهم";
    else if (num === "11") return "يازدهم";
    else if (num === "12") return "دوازدهم";

    return "";
  };

  nextlinetoBR(str: string) {
    return str.replace(/\n/g, "<br/>");
  };

  reverseStr(str: string) {
    return str.split('').reverse().join('');
  };

  copyElements(src: any, dest: any) {
    for (let property in dest) {
      if (dest.hasOwnProperty(property) && !property.startsWith('_')) {
        if (src.hasOwnProperty(property)) {
          dest[property] = src[property];
        }
      }
    }
  }

  copySelectedElements(src: any, dest: any, keys: Array<string>) {
    keys.forEach(key => {
          dest[key] = src[key];
    });
  }

}
