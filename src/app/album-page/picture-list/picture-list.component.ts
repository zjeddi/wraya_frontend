import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { SessionService } from '../../services/session.service';
import { WebService } from '../../services/web.service';
import { UtilService } from '../../services/util.service';
import { PicturesBoxComponent } from '../../templates/pictures-box/pictures-box.component';
import { IconsModule } from '../../templates/icons/icons.module';
import { Location } from '@angular/common';

@Component({
  selector: 'picture-list',
  imports: [
    PicturesBoxComponent,
    IconsModule
  ],
  templateUrl: './picture-list.component.html',
  styleUrl: './picture-list.component.css'
})
export class PictureListComponent implements OnChanges {
  @Input() year!: string;
  figures: Array<any> = [];
  app: boolean = false;

  constructor(private location: Location,
    private sessionService: SessionService,
    private webService: WebService,
    private utilService: UtilService) { }

  async ngOnChanges(changes: SimpleChanges) {
    this.app = this.sessionService.data.app;
    if (changes['year']) {
      this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true);
      await this.loadAlbum();
    }
  }

  async loadAlbum() {
    const response = await this.webService.getAlbumData(this.year);
    this.figures = [];
    let figures = [];
    if (response.entity) {
      const pdata = response.entity;
      for (let j = 0; j < pdata.pics.length; j++) {
        let pic = pdata.pics[j];
        let pcaption: string = pic.title;
        const psrc: string = this.sessionService.getStgPath(pic.img, "album", "");
        const pthumb: string = this.sessionService.getStgPath(pic.simg, "album", "");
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

  goBack() {
    this.location.back();
  }
}
