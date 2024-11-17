import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WebService } from '../services/web.service';
import { UtilService } from '../services/util.service';
import { SessionService } from '../services/session.service';
import { Lightbox, LightboxModule } from 'ngx-lightbox';

@Component({
  selector: 'app-group-album-page',
  standalone: true,
  imports: [LightboxModule, CommonModule],
  templateUrl: './group-album-page.component.html',
  styles: ``
})
export class GroupAlbumPageComponent implements OnChanges {
  @Input() tid: string = "";
  @Input() fgroup: string = "";
  @Input() egroup: string = "";
  items: Array<any> = [];
  figures: Array<{src: string, caption: string, thumb: string}> = [];

  constructor(private lightbox: Lightbox, 
    private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService) { }

  async ngOnChanges() {
    this.figures = [];
    this.sessionService.setPageVisibleColumns(false, false, false, true, false, false, true, this.tid);
    this.items = [];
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
          const figure = { "src": psrc, "caption": pcaption, "thumb": pthumb };
          this.figures.push(figure);
        }
    } else {
      this.utilService.modalAlert(response.message, "danger", false);
    }
  }

  open(index: number) {
    this.lightbox.open(this.figures, index, {showDownloadButton:true});
  }
}
