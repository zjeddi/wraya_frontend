import { CacheService } from './../services/cache.service';
import { IFormStructure } from './../models/common/iform-structure';
import { UtilService } from './../services/util.service';
import { WebService } from './../services/web.service';
import { AfterViewChecked, AfterViewInit, Component, HostListener, inject, Input } from '@angular/core';
import { SessionService } from '../services/session.service';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HtmBoxComponent } from "../templates/htm-box/htm-box.component";
import { NgxMaskDirective } from 'ngx-mask';
import { IconsModule } from "../templates/icons/icons.module";
import { AllowInputDirective } from '../services/directives/allow-input.directive';
import { PageControl } from '../models/common/page-control.model';
import { TitleTextComponent } from "../templates/title-text/title-text.component";
import { ButtonPanelComponent } from "../templates/button-panel/button-panel.component";
import { StarTagComponent } from "../templates/star-tag/star-tag.component";
import { ConstantService } from '../services/constant.service';
import { PaymentEvents } from '../models/enums/payment-events';
import { TempDataTypes } from '../models/enums/temp-data-types';
import SignaturePad from "signature_pad";

@Component({
  selector: 'app-form-page',
  imports: [CommonModule, ReactiveFormsModule, HtmBoxComponent, NgxMaskDirective, IconsModule, AllowInputDirective, 
    TitleTextComponent, ButtonPanelComponent, StarTagComponent],
  templateUrl: './form-page.component.html',
  styleUrl: './form-page.component.less'
})

export class FormPageComponent implements AfterViewInit, AfterViewChecked {

  @Input() op!: string;
  @Input() id!: string;
  formId: string = "";
  @HostListener("window:storage", ["$event"])
  async onStorageChange(event: StorageEvent) {
    console.log("Finance LocalStorage Change");
    if (event.key === PaymentEvents.FORM_PAYMENT) {
      console.log("Finance FORM detection");
      const amount = event.newValue;
      console.log("Finance Form payment : " + amount);
      console.log("Finance LocalStorage value : ");
      console.log(localStorage);
      console.log("Finance LocalStorage value after deletion : ");
      this.cacheService.deletePaymentAmountData(PaymentEvents.FORM_PAYMENT);
      if (amount) {
        const fid = this.ttype.split('_')[1];
        if (fid === this.formId) {
          let paymentBox = document.getElementById("paymentBox") as HTMLInputElement;
          paymentBox.value = amount;
          this.sessionService.data.deleteTempData(TempDataTypes.TRANSACTIONS);
          console.log("Finance invalidating transactions cache");
          await this.submitForm();
        }
      }
    }
  }

  control: PageControl = new PageControl();
  formConfig: IFormStructure[] = [];
  dynamicForm: FormGroup = this.formBuilder.group({});
  sig!: SignaturePad;
  files: Array<{"name": string, "file": File}> = [];
  uniqFieldIndex: number = 0;
  uniqFieldValue: string = "";
  smsConfirmMessage!: string;
  ncode: string = "";
  ttype: string = "";
  minPayment: number = 0;

  constructor (private formBuilder: FormBuilder,
    private cacheService: CacheService,
    private constantService: ConstantService,
    private sessionService: SessionService,
    private utilService: UtilService,
    private webService: WebService
  ) {}
  
  async ngAfterViewInit() {
    this.control.op = "submit";
    this.control.enabled = true;
    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true);
  
    const response = await this.webService.showForm(this.id);
    if (response.entity) {
        const parser = new DOMParser();
        const formData = parser.parseFromString(response.entity.context,"text/xml");
        this.formId = this.utilService.getXmlNodeValue(formData, "ID").trim();
        this.smsConfirmMessage = this.utilService.getXmlNodeValue(formData, "SMSConfirmMessage").trim();
        const referenceForm = this.utilService.getXmlNodeValue(formData, "referenceForm").trim();
        let formGroup: Record<string, any> = {};
        this.processFormXml(formData);
        this.fillFormGroup(formGroup);
        this.dynamicForm = this.formBuilder.group(formGroup);
    } else {
      this.utilService.modalError(response.message, "danger", false);
      window.history.back();
    }
  }

  ngAfterViewChecked() {
    if (!this.sig) {
      try {
        this.sig = new SignaturePad(<HTMLCanvasElement>document.getElementById("canvas"));
      } catch {
      }
    }
  }
 
  clear() {
    this.sig.clear();
  }

  async paymentLink() {
    let ncode = "";
    const ncodeBox = document.getElementById(this.ncode) as HTMLInputElement;
    if (ncodeBox) {
      ncode = ncodeBox.value.replaceAll('_', '');
    }
    if (ncode) {
      let tdebt = this.minPayment;
      let ttype = "form_" + this.formId;
      this.ttype = ttype;

      const mdl = await this.utilService.paymentLink(this.sessionService.data.config.finance.terminalInfos, ttype, tdebt, this.ncode);
    } else {
      this.utilService.modalAlert(this.constantService.messages.ncodeReuired, "danger", false);
    }
  }

  onChange(event: any) {
    const file: File = event.target.files[0];
    if (file.size > this.constantService.FORM_MAX_FILE_UPLOAD_SIZE) {
      const ebox = <HTMLInputElement>(document.getElementById(event.target.name));
      ebox.value = "";
      this.utilService.modalError(this.constantService.messages.largeFormFileSelected, "danger", false);
      return;
    } else {
      const fid = event.target.name + "^" + event.target.title;

      if (file) {
        this.files.push({name: fid, file: file});
      }
    }
  }    

  async onSubmit() {
    await this.submitForm();
  }

  async submitForm() {
    console.log(this.dynamicForm.value);
    if (!this.dynamicForm.valid) {
      this.dynamicForm.markAllAsTouched();
      return;
    }

    let paymentBox = document.getElementById("paymentBox");
    if (paymentBox) {
      const payment = (paymentBox as HTMLInputElement).value;
      if (!payment) {
        await this.paymentLink();
        return;
      }
    }

    let formXml = "<?xml version=\"1.0\" encoding=\"UTF-16\"?><formFields>";
    let mobileNums = [];
    for (let i = 0; i < this.formConfig.length; i++) {
      const element = this.formConfig[i];

      if (element.type !== "span" && element.type !== "hr") {
        if (element.type === "signature") {
          let signature = (this.sig) ? this.sig.toDataURL() : "";
          formXml += "<Field><Type>Signature</Type><fieldName>" + element.label + "</fieldName><Data>" + signature  +"</Data></Field>";    
        } else if (element.type === "pic" || element.type === "personelypic" || element.type === "file") {
          let evalue = this.files.some(file => file.name === (element.name + '^' + element.label)) ? "Yes" : "";
          formXml += "<Field><Type>" + element.otype + "</Type><fieldName>" + element.label + "</fieldName><Data>" + evalue +"</Data></Field>";    
        } else {
          let otype = element.otype;
          let elabel = element.label;
          let evalue = "";
          if (element.type === "radio") {
            let relements = document.getElementsByName(element.name);
            for (let rindex = 0; rindex <relements.length; rindex++) {
              const elementBox = <HTMLInputElement>(relements[rindex]);
              if (elementBox.checked) {
                evalue = elementBox.value;
                break;
              }
            }
          } else if (element.type === "groupselect") {
            let relements = document.getElementsByName(element.name);
            for (let rindex = 0; rindex <relements.length; rindex++) {
              const elementBox = <HTMLInputElement>(relements[rindex]);
              if (elementBox.checked) {
                evalue += "^" + elementBox.title;
              }
            }
            if (evalue) {
              evalue = evalue.substring(1);
            }
          } else {
            const elementBox = <HTMLInputElement>(document.getElementById(element.name));
            if (element.type === "check") {
              evalue = (elementBox.checked) ? "1" : "0";
            } else {
              evalue = elementBox.value;
            }
            if (element.type === "nationalcode" && this.uniqFieldIndex >= 0) {
              this.uniqFieldValue = evalue;
            }
          }
          formXml += "<Field><Type>" + otype + "</Type><fieldName>" + elabel + "</fieldName><Data>" + evalue  +"</Data></Field>";
          
          if (otype === "MobilePhone") {
            mobileNums.push(evalue);
          }
        }
      }
    }
    formXml += "</formFields>";

    this.control.enabled = false;
    this.control.submitting = true;
    const response = await this.webService.postFormData(this.id, formXml, mobileNums, this.smsConfirmMessage, this.files, this.uniqFieldIndex, this.uniqFieldValue);
    if (response.entity) {
      const pdata = response.entity;
      this.control.msg = "اطلاعات فرم شما با موفقيت ارسال شد. کد رهگيری شما : " + pdata.context.split(';')[1];
      this.control.enabled = true;
      this.control.submitting = false;
      this.control.submitted = true;
      this.control.msgtype = "text-success";
    } else {
      this.utilService.modalError(response.message, "danger", false);
      this.control.enabled = true;
      this.control.submitting = false;
      this.control.submitted = false;
        return;
    }
  }

  processFormXml(formFields: Document) {
    const fields = formFields.querySelectorAll("formFields > Field");

    let index = 0;
    fields.forEach((field) => {
      const fieldType = field.querySelector("Type")?.textContent || "";
      const ctype = fieldType.toLowerCase();

      const creq = field.querySelector("Required")?.textContent === "1";
      const clabel = field.querySelector("fieldName")?.textContent || "";
      const cmax = field.querySelector("maxLength")?.textContent || "";
      const cval = field.querySelector("Value")?.textContent || "";
      const dval = field.querySelector("Default")?.textContent || "";
      const cname = fieldType.toLocaleLowerCase() + "_" + index;
      const cuniq = field.querySelector("Uniq")?.textContent === "1";
      const cminvstr = field.querySelector("Minimum")?.textContent || "0";
      const cmaxvstr = field.querySelector("Maximum")?.textContent || "0";
      const cminv = parseInt(cminvstr);
      const cmaxv = parseInt(cmaxvstr);
      if (cuniq) {
        this.uniqFieldIndex = (index + 1);
      }

      switch (fieldType) {
        case "Span":
          this.formConfig.push({ required: false, type: ctype, otype: fieldType, name: cval });
          break;
        case "HR":
          this.formConfig.push({ required: false, type: "hr", otype: fieldType, name: "hr" });
          break;
        case "Int":
        case "Float":
          this.formConfig.push({ otype: fieldType, type: "number", name: "text_" + index, label: clabel, required: creq, maxLength: cmax, value: dval, min: cminv, max: cmaxv });
          break;
        case "PayOnline":
          this.formConfig.push({ otype: fieldType, type: "payonline", name: "text_" + index, label: clabel, required: false, maxLength: cmax, value: dval, min: cminv, max: cmaxv });
          this.minPayment = cminv;
          break;
        case "Text":
        case "TextArea":
        case "Pic":
        case "PersonelyPic":
        case "File":
          this.formConfig.push({ otype: fieldType, type: ctype, name: cname, label: clabel, required: creq, maxLength: (cmax ? cmax : "500") });
          break;
        case "Signature":
          this.formConfig.push({ otype: fieldType, type: ctype, name: cname, label: clabel, required: false });
          break;
        case "Check":
          this.formConfig.push({ otype: fieldType, type: ctype, name: cname, label: clabel, required: creq });
          break;
        case "NationalCode":
          this.formConfig.push({ otype: fieldType, type: ctype, label: clabel, name: "text_" + index, required: creq });
          this.ncode = "text_" + index;
          break;
        case "MobilePhone":
        case "URL":
        case "FDate":
        case "EMail":
          this.formConfig.push({ otype: fieldType, type: ctype, label: clabel, name: "text_" + index, required: creq });
          break;
        case "Select":
        case "groupSelect":
        case "Radio":
          const soptions = field.querySelector("Options")?.textContent || "";
          let options = [];
          for (let i = 0; i < soptions.split('^').length; i++) {
            const soption = soptions.split('^')[i];
            options.push({"label": soption, "value": soption});
          }
          if (fieldType === "Select") {
            this.formConfig.push({ otype: fieldType, type: ctype, value: options[0].value, label: clabel, name: cname, required: creq, options: options });
          } else {
            this.formConfig.push({ otype: fieldType, type: ctype, label: clabel, name: cname, required: creq, options: options });
          }
          break;
      }
      index++;
    });
  }

  fillFormGroup(formGroup: Record<string, any>) {
    this.formConfig.forEach((control) => {
      let controlValidators: Validators[] = [];
      if (control.required) {
        controlValidators.push(Validators.required);
      }
      if (control.type === "email") {
        controlValidators.push(Validators.email);
      }
      formGroup[control.name] = [control.value|| '', controlValidators];
    });
  }
}
