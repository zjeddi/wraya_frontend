import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WebService } from '../services/web.service';
import { UtilService } from '../services/util.service';
import { SessionService } from '../services/session.service';
import { ImageItem } from 'ng-gallery';
import { PicturesBoxComponent } from "../templates/pictures-box/pictures-box.component";

@Component({
    selector: 'app-group-album-page',
    imports: [CommonModule, PicturesBoxComponent],
    templateUrl: './group-album-page.component.html',
    styleUrl: './group-album-page.component.less'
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
    let response = await this.webService.getGroupAlbum(this.tid, this.group);
    if (response.entity) {
        const pdata = response.entity;
        for (let j = 0; j < pdata.pics.length; j++) {
          let pic = pdata.pics[j];
          let pcaption = pic.title;
          const psrc = this.utilService.getFilePath(pic.img);
          const pthumb = this.utilService.getFilePath(pic.simg);
          if (!pcaption) {
            pcaption = pic.comment;
          }
          else if (pic.comment) {
            pcaption = pcaption + " : " + pic.comment;
          }
          const figure = new ImageItem({ src: psrc, thumb: pthumb });
          figures.push(figure);
        }

        this.figures = this.utilService.clone(figures);
    } else {
      this.utilService.modalError(response.message, "danger", false);
    }
  }
}
