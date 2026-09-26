import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WebService } from '../../services/web.service';
import { UtilService } from '../../services/util.service';
import { SessionService } from '../../services/session.service';
import { PicturesBoxComponent } from "../../templates/pictures-box/pictures-box.component";

@Component({
    selector: 'app-group-album-page',
    imports: [
      CommonModule, 
      PicturesBoxComponent
    ],
    templateUrl: './group-album-page.component.html',
    styleUrl: './group-album-page.component.css'
})
export class GroupAlbumPageComponent implements OnChanges {
  @Input() tid: string = "";
  @Input() title: string = "";
  @Input() group: string = "";
  figures: Array<any> = [];

  constructor(
    private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService) { }

  async ngOnChanges() {
    this.title = decodeURI(this.title);
    this.group = decodeURI(this.group);
    this.figures = [];
    let figures = [];
    this.sessionService.setPageVisibleColumns(false, true, false, false, true, false, false, true, true, true, this.tid);
    const response = await this.webService.getGroupAlbum(this.tid, this.group);
    if (response.entity) {
        const pdata = response.entity;
        let groupid = pdata.tid;
        for (let j = 0; j < pdata.pics.length; j++) {
          let pic = pdata.pics[j];
          let pcaption = pic.title;
          const psrc = this.sessionService.getStgPath(pic.img, "pic", groupid);
          const pthumb = this.sessionService.getStgPath(pic.simg, "pic", groupid);
          if (!pcaption) {
            pcaption = pic.comment;
          }
          else if (pic.comment) {
            pcaption = pcaption + " : " + pic.comment;
          }
          figures.push({ src: psrc, thumb: pthumb, caption: pcaption });
        }

        this.figures = this.utilService.clone(figures);
    } else {
      await this.utilService.modalError(response.message, "danger", false);
    }
  }
}
