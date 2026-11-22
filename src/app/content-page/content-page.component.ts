import { SecurityService } from './../services/security.service';
import { AfterViewInit, Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { SessionService } from '../services/session.service';
import { WebService } from '../services/web.service';
import { UtilService } from '../services/util.service';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { IconsModule } from '../templates/icons/icons.module';
import { HtmBoxComponent } from "../templates/htm-box/htm-box.component";
import { fadeInAnimation } from '../services/animations';
import { Location } from '@angular/common';
import { GroupSettingsService } from '../services/group-settings.service';

@Component({
    selector: 'content-page',
    imports: [
      NgbModule, 
      IconsModule, 
      HtmBoxComponent
    ],
    templateUrl: './content-page.component.html',
    styleUrl: './content-page.component.css',
    animations: [fadeInAnimation]
})

export class ContentPageComponent implements OnChanges, AfterViewInit {
  content: any = {};
  itemsreceived: boolean = false;
  @Input() id: string = "";
  @Input() tid: string = "-";
  TCRate: object = { CID: "", CType: "", CRate: 0, beenRated: false };
  imgalt: string = "";
  app: boolean = false;

  constructor(private location: Location,
    private webService: WebService, 
    private groupSettingsService: GroupSettingsService,
    private sessionService: SessionService,
    private securityService: SecurityService,
    private utilService: UtilService) { }

  async ngOnChanges(changes: SimpleChanges) {
    if (changes['id'] || changes['tid']) {
      this.app = this.sessionService.data.app;
      if (this.tid) {
        if (this.tid.length > 1) {
          await this.groupSettingsService.ensureSettings(this.tid);
        }
      }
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
            const password = await prompt("برای ادامه لطفا گذرواژه را وارد نماييد");
            if (password !== cpassword) {
                alert("متاسفانه مشاهده مطلب برای شما غيرفعال است");
                window.history.back();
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
          this.content.file = this.sessionService.getStgPath(this.content.file, "content", this.sessionService.groupData.id);
        }
        this.content.img1 = decodeURIComponent(cimg1!);
        if (this.content.img1) {
          this.content.img1 = this.sessionService.getStgPath(this.content.img1, "content", this.sessionService.groupData.id);
        }
        this.content.img2 = decodeURIComponent(cimg2!);
        if (this.content.img2) {
          this.content.img2 = this.sessionService.getStgPath(this.content.img2, "content", this.sessionService.groupData.id);
        }
        this.content.img3 = decodeURIComponent(cimg3!);
        if (this.content.img3) {
          this.content.img3 = this.sessionService.getStgPath(this.content.img3, "content", this.sessionService.groupData.id);
        }
        this.content.img4 = decodeURIComponent(cimg4!);
        if (this.content.img4) {
          this.content.img4 = this.sessionService.getStgPath(this.content.img4, "content", this.sessionService.groupData.id);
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
  }
  
  getSetting(val: number) {
    this.content.canrate = ((val & 1) === 1);
    this.content.enablecomment = ((val & 2) === 2);
    this.content.showcomments = ((val & 4) === 4);
    this.content.publiccomment = ((val & 8) === 8);
    this.content.hidestats = ((val & 16) === 16);
  };

  ngAfterViewInit() {
    this.sessionService.setPageVisibleColumns(true, true, false, true, false, true, true, true, this.tid);
  }

  getImageName(url: string): string {
    return url.substring(url.lastIndexOf('/') + 1).split('?')[0] || 'image';
  }

  goBack() {
    this.location.back();
  }
}
