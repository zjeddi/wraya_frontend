import { SecurityService } from './security.service';
import { environment } from '../../environments/environment.dev';
import { ConstantService } from './constant.service';
import { Injectable, inject } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { HttpErrorResponse } from '@angular/common/http';
import { AlertBoxComponent } from '../templates/alert-box/alert-box.component';
import { AlertHtmComponent } from '../templates/alert-htm/alert-htm.component';
import { AlertUrlComponent } from '../templates/alert-url/alert-url.component';
import { OnlinePaymentComponent } from '../templates/online-payment/online-payment.component';
import { Router } from '@angular/router';
import { concat, concatMap, delay, from, ignoreElements, interval, map, of, repeat, take } from 'rxjs';
import { TransactionType } from '../models/enums/transaction-type';

declare global {
  interface Window { UtilService: UtilService; }
}

@Injectable({
  providedIn: 'root'
})

export class UtilService {
	private modalService = inject(NgbModal);
  
  constructor(private router: Router,
    private constantService: ConstantService,
    private securityService: SecurityService) { 
      window.UtilService = this;
    }

  checkIfImageExists(url: string, callback: any) {
      const img = new Image();
      img.src = url;
  
      if (img.complete) {
        callback(true);
      } else {
        img.onload = () => {
          callback(true);
        };
        
        img.onerror = () => {
          callback(false);
        };
      }
  }
  
  handleError(error: HttpErrorResponse) {
    return;
      //return throwError(() => this.alertError());
  }
  
  addFormF(formId: string) {
    this.router.navigate(["form/add/" + formId]);
    //const src = "/frame/form/add/" + formId + "/6000";
    //this.router.navigate([src]);
  }

  editFormF(formId: string) {
    const formSrc = this.securityService.encode_b64(this.constantService.urls.webformUrl + "?op=edit&formID=" + formId.toUpperCase());
    const src = "/frame/" + formSrc + "/6000";
    this.router.navigate([src]);
  }

  showFormF(formId: string) {
    const formSrc = this.securityService.encode_b64(this.constantService.urls.webformUrl + "?op=show&formID=" + formId.toUpperCase());
    const src = "/frame/" + formSrc + "/6000";
    this.router.navigate([src]);
  }

  async routeTo(link: string) {
    await this.router.navigate([link]);
  }

  async paymentLink(terminalInfos: any, ttype: string, tdebt: number, ncode: string) {
    let minPayment = 0;
    let bankName = terminalInfos.terminals.OTHER.bankName;
    if (ttype === TransactionType.TUITION) {
        if (terminalInfos.terminals.TUITION) {
            bankName = terminalInfos.terminals.TUITION.bankName;
        }
        minPayment = terminalInfos.minTuitionPayment;
    } else if (ttype === TransactionType.TRANSPORT) {
        if (terminalInfos.terminals.TRANSPORT) {
            bankName = terminalInfos.terminals.TRANSPORT.bankName;
        }
        minPayment = terminalInfos.minTransportPayment;
    } else if (ttype === TransactionType.MEAL) {
        if (terminalInfos.terminals.MEAL) {
            bankName = terminalInfos.terminals.MEAL.bankName;
        }
        minPayment = terminalInfos.minMealPayment;
    } else if (ttype.startsWith(TransactionType.BILL)) {
        if (terminalInfos.terminals.TUITION) {
            bankName = terminalInfos.terminals.TUITION.bankName;
        }
        minPayment = tdebt;
    } else if (ttype.startsWith(TransactionType.FORM)) {
        if (terminalInfos.terminals.OTHER) {
            bankName = terminalInfos.terminals.OTHER.bankName;
        }
        minPayment = tdebt;
    } else if (ttype.startsWith(TransactionType.REGISTER)) {
        if (terminalInfos.terminals.REGISTER) {
            bankName = terminalInfos.terminals.REGISTER.bankName;
        }
        minPayment = tdebt;
    }

		const modalRef = await this.modalService.open(OnlinePaymentComponent, { size: "lg" });
		modalRef.componentInstance.type = ttype;
    modalRef.componentInstance.ncode = ncode;
		modalRef.componentInstance.debt = tdebt;
    modalRef.componentInstance.min = minPayment;
    modalRef.componentInstance.bank = bankName;
    return modalRef;
  }

  async modalAlert(message: string, type: string, confirm: boolean) {
		const modalRef = await this.modalService.open(AlertBoxComponent);
		modalRef.componentInstance.message = message;
		modalRef.componentInstance.type = type;
		modalRef.componentInstance.Confirm = confirm;
    return modalRef;
  };

  async modalError(message: string, type: string, confirm: boolean) {
    if (message) {
		  return await this.modalAlert(message, type, confirm);
    } else {
		  return await this.modalAlert(this.constantService.messages.error, type, confirm);
    }
  };

  async modalHtm(title: string, htm: string, _scrollable: boolean, _size: string) {
		const modalRef = await this.modalService.open(AlertHtmComponent, { scrollable: _scrollable,  size: _size });
		modalRef.componentInstance.title = title;
		modalRef.componentInstance.htm = htm;
    return modalRef;
  };

  async modalUrl(title: string, url: string, _size: string) {
		const modalRef = await this.modalService.open(AlertUrlComponent, { size: _size });
    modalRef.componentInstance.title = title;
    modalRef.componentInstance.url = this.securityService.getSafeUrl(url);
    return modalRef;
  };

  async alertSuccess() {
    await this.modalAlert(this.constantService.messages.success, "success", false);
  };

  async alertSuccessMessage() {
    await this.modalAlert(this.constantService.messages.successMsg, "success", false);
  };

  async alertSuccessDelete() {
    await this.modalAlert(this.constantService.messages.successDelete, "success", false);
  };

  async alertError() {
    await this.modalAlert(this.constantService.messages.error, "danger", false);
  };

  async alertIncompleteForm() {
    await this.modalAlert(this.constantService.messages.incompleteForm, "danger", false);
  };

  async alertCaptchaError() {
    await this.modalAlert(this.constantService.messages.captchaError, "danger", false);
  };

  async confirm() {
    return (await confirm("آيا مطمئن هستيد؟"));
  };

  getXmlNodeValue(xml: XMLDocument, node: string) {
    try {
      return this.getXmlNodeData(xml, node)!.nodeValue!;
    } catch(ex) {
      return "";
    }
  };

  getXmlNodeData(xml: XMLDocument, node: string) {
    try {
      return xml.getElementsByTagName(node)[0].childNodes[0];
    } catch(ex) {
      return null;
    }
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

  reverseStr(str: string) {
    return str.split('').reverse().join('');
  };

  extractDomainUrl (url: string) {
    const reverseUrl = this.reverseStr(url);
    const index = reverseUrl.indexOf('/');
    return (url.substring(0, url.length - index - 1));
  };

  nextlinetoBR(str: string) {
    return str.replace(/\n/g, "<br/>");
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

  clone(src: any): any {
    return JSON.parse(JSON.stringify(src));
  }

  typeEffect(word: string) {
    return concat(
      this.type({ word, speed: 50 }),
      of('').pipe(delay(1200), ignoreElements()),
      this.type({ word, speed: 30, backwards: true }),
      of('').pipe(delay(300), ignoreElements())
    );
  }

  getTypewriterEffect(titles: string[]) {
    return from(titles).pipe(
      concatMap(title => this.typeEffect(title)),
      repeat()
    );
  }

  getUploadPath(stp: string) {
    const tp = stp.toUpperCase();
    if (tp == "PS_") return "0";
    else if (tp == "PS2_") return "1";
    else if (tp == "PS3_") return "2";
    else if (tp == "PS4_") return "3";
    else if (tp == "PS5_") return "4";
    else if (tp == "PS6_") return "5";
    else if (tp == "S_") return "100";
    else if (tp == "S2_") return "101";
    else if (tp == "S3_") return "102";
    else if (tp == "S4_") return "103";
    else if (tp == "S5_") return "104";
    else if (tp == "S6_") return "105";
    else if (tp == "G_") return "200";
    else if (tp == "G2_") return "201";
    else if (tp == "G3_") return "202";
    else if (tp == "G4_") return "203";
    else if (tp == "G5_") return "204";
    else if (tp == "G6_") return "205";
    else if (tp == "H_") return "300";
    else if (tp == "H2_") return "301";
    else if (tp == "H3_") return "302";
    else if (tp == "H4_") return "303";
    else if (tp == "H5_") return "304";
    else if (tp == "H6_") return "305";
    else return "";
  }

  private type({ word, speed, backwards = false }: any) {
    return interval(speed).pipe(
      map(x => backwards ? word.substring(0, word.length - x) : word.substring(0, x + 1)),
      take(word.length)
    );
  }
}

