import { SecurityService } from './../services/security.service';
import { AfterViewInit, Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SessionService } from '../services/session.service';
import { WebService } from '../services/web.service';
import { UtilService } from '../services/util.service';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { IconsModule } from '../templates/icons/icons.module';
import { HtmBoxComponent } from "../templates/htm-box/htm-box.component";
import { fadeInAnimation } from '../services/animations';

@Component({
    selector: 'app-content-page',
    imports: [CommonModule, NgbModule, IconsModule, HtmBoxComponent],
    templateUrl: './content-page.component.html',
    styleUrl: './content-page.component.less',
    animations: [fadeInAnimation]
})

export class ContentPageComponent implements OnChanges, AfterViewInit {
  content: any = {};
  itemsreceived: boolean = false;
  @Input() id: string = "";
  @Input() tid: string = "-";
  TCRate: object = { CID: "", CType: "", CRate: 0, beenRated: false };
  imgalt: string = "";

  constructor(private webService: WebService, 
    private sessionService: SessionService,
    private securityService: SecurityService,
    private utilService: UtilService) { }

  async ngOnChanges() {
    this.itemsreceived = false;
    const response = await this.webService.getContent(this.tid, this.id);
    this.itemsreceived = true;
    if (response.entity) {
        const jsonData = response.entity;
        let crate = 0;
        let raters = jsonData.raters;
        let beenrated = false;
        try
        {
            this.content.visit = jsonData.visit;
            crate = parseFloat(raters);
            beenrated = (raters.indexOf(this.sessionService.data.ip) >= 0);
        }
        catch (ex)
        {
            //console.log((ex as Error).message);
        }
        let newsDataStr = this.securityService.decode_b64(jsonData.content);

        let parser = new DOMParser();
        let newsData = parser.parseFromString(newsDataStr,"text/xml");

        let cpassword = this.utilService.getXmlNodeValue(newsData, "password");
        if (cpassword) {
            const password = prompt("برای ادامه رمز مطلب را وارد نماييد");
            if (password !== cpassword) {
                this.content.control.error = true;
                this.content.control.msgtype = "text-danger";
                this.content.control.msg = "شما مجاز به مشاهده مطلب نيستيد";
                return;
            }
        }
        const cimg1 = this.utilService.getXmlNodeValue(newsData, "img1");
        const cimg2 = this.utilService.getXmlNodeValue(newsData, "img2");
        const cimg3 = this.utilService.getXmlNodeValue(newsData, "img3");
        const cimg4 = this.utilService.getXmlNodeValue(newsData, "img4");
        const cfile = this.utilService.getXmlNodeValue(newsData, "file");
        const csetting = this.utilService.getXmlNodeValue(newsData, "setting");
        const comments = this.utilService.getXmlNodeValue(newsData, "comments");

        this.content.author = this.utilService.getXmlNodeValue(newsData, "author");
        this.content.date = this.utilService.getXmlNodeValue(newsData, "date");
        this.content.title = this.utilService.getXmlNodeValue(newsData, "title");
        this.content.context = this.utilService.getXmlNodeValue(newsData, "ccontext").trim();
        if (!this.content.context) {
          this.content.context = this.utilService.getXmlNodeValue(newsData, "abstract").trim();
        }
        
        this.content.file = decodeURIComponent(cfile!);
        this.content.attachmentIcon = this.utilService.getAttachmentIcon(this.content.file);
        if (this.content.file) {
          if (this.tid) {
            let gid = this.sessionService.groupData.id;
            if (gid === null || gid === '') {
              this.content.file = this.utilService.getFilePath("getFile.aspx?fprefix=" + this.tid + "&tfid=" + this.securityService.encrypt("/Content/" + this.content.file));
            } else {
              this.content.file = this.utilService.getFilePath("getFile.aspx?tfid=" + this.securityService.encrypt(gid + "/Content/" + this.content.file));
            }
          } else {
            this.content.file = this.utilService.getFilePath("getFile.aspx?P=0&fid=" + this.securityService.encrypt(this.content.file));
          }
        }
        this.content.img1 = decodeURIComponent(cimg1!);
        if (this.content.img1) {
          if (this.tid) {
            let gid = this.sessionService.groupData.id;
            if (gid === null || gid === '') {
              this.content.img1 = this.utilService.getFilePath("getFile.aspx?fprefix=" + this.tid + "&tfid=" + this.securityService.encrypt("/Content/" + this.content.img1));
            } else {
              this.content.img1 = this.utilService.getFilePath("getFile.aspx?tfid=" + this.securityService.encrypt(gid + "/Content/" + this.content.img1));
            }
          } else {
            this.content.img1 = this.utilService.getFilePath("getFile.aspx?P=0&fid=" + this.securityService.encrypt(this.content.img1));
          }
        }
        this.content.img2 = decodeURIComponent(cimg2!);
        if (this.content.img2) {
          if (this.tid) {
            let gid = this.sessionService.groupData.id;
            if (gid === null || gid === '') {
              this.content.img2 = this.utilService.getFilePath("getFile.aspx?fprefix=" + this.tid + "&tfid=" + this.securityService.encrypt("/Content/" + this.content.img2));
            } else {
              this.content.img2 = this.utilService.getFilePath("getFile.aspx?tfid=" + this.securityService.encrypt(gid + "/Content/" + this.content.img2));
            }
          } else {
            this.content.img2 = this.utilService.getFilePath("getFile.aspx?P=0&fid=" + this.securityService.encrypt(this.content.img2));
          }
        }
        this.content.img3 = decodeURIComponent(cimg3!);
        if (this.content.img3) {
          if (this.tid) {
            let gid = this.sessionService.groupData.id;
            if (gid === null || gid === '') {
              this.content.img3 = this.utilService.getFilePath("getFile.aspx?fprefix=" + this.tid + "&tfid=" + this.securityService.encrypt("/Content/" + this.content.img3));
            } else {
              this.content.img3 = this.utilService.getFilePath("getFile.aspx?tfid=" + this.securityService.encrypt(gid + "/Content/" + this.content.img3));
            }
          } else {
            this.content.img3 = this.utilService.getFilePath("getFile.aspx?P=0&fid=" + this.securityService.encrypt(this.content.img3));
          }
        }
        this.content.img4 = decodeURIComponent(cimg4!);
        if (this.content.img4) {
          if (this.tid) {
            let gid = this.sessionService.groupData.id;
            if (gid === null || gid === '') {
              this.content.img4 = this.utilService.getFilePath("getFile.aspx?fprefix=" + this.tid + "&tfid=" + this.securityService.encrypt("/Content/" + this.content.img4));
            } else {
              this.content.img4 = this.utilService.getFilePath("getFile.aspx?tfid=" + this.securityService.encrypt(gid + "/Content/" + this.content.img4));
            }
          } else {
            this.content.img4 = this.utilService.getFilePath("getFile.aspx?P=0&fid=" + this.securityService.encrypt(this.content.img4));
          }
        }
        this.content.hasImage = (this.content.img1 || this.content.img2 || this.content.img3 || this.content.img4);

        this.getSetting(parseInt(csetting!));
        this.TCRate = { CID: this.id, CType: "Content", CRate: crate, beenRated: beenrated };

        let ccomments = [];
        if (this.content.showcomments) {
            let icomments = comments!.split("!*)");
            for (let i = 0; i < icomments.length; i++) {
                if (icomments[i]) {
                    let items = icomments[i].split("^");
                    let comment = { Name: items[0], Date: items[1], Time: items[2].substring(0, 5), Message: items[3], Link: "" };
                    ccomments.push(comment);
                }
            }
        }

        this.imgalt = this.sessionService.data.config.imgalt + " : " + this.content.title;
    } else {
        await this.utilService.modalError(response.message, "danger", false);
      }
  }
  
  getSetting(val: number) {
    this.content.canrate = ((val & 1) === 1);
    this.content.enablecomment = ((val & 2) === 2);
    this.content.showcomments = ((val & 4) === 4);
    this.content.publiccomment = ((val & 8) === 8);
    this.content.hidestats = ((val & 16) === 16);
  };

  ngAfterViewInit() {
    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true, this.tid);
  }
}
