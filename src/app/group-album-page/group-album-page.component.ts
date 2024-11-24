import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WebService } from '../services/web.service';
import { UtilService } from '../services/util.service';
import { SessionService } from '../services/session.service';
import { GalleryModule, ImageItem } from 'ng-gallery';
import { LightboxModule } from 'ng-gallery/lightbox';


@Component({
  selector: 'app-group-album-page',
  standalone: true,
  imports: [ CommonModule, GalleryModule, LightboxModule ],
  templateUrl: './group-album-page.component.html',
  styles: ``
})
export class GroupAlbumPageComponent implements OnChanges {
  @Input() tid: string = "";
  @Input() fgroup: string = "";
  @Input() egroup: string = "";
  figures: Array<any> = [];

  constructor(
    private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService) { }

  async ngOnChanges() {
    this.figures = [];
    this.sessionService.setPageVisibleColumns(false, false, false, true, false, false, true, this.tid);
    let response = await this.webService.getGroupAlbum(this.tid, this.egroup);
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
          const figure = { "src": psrc, "thumb": pthumb };
          this.figures.push(figure);
        }
    } else {
      this.utilService.modalAlert(response.message, "danger", false);
    }
  }
}
