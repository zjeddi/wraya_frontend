import { UtilService } from './../services/util.service';
import { WebService } from './../services/web.service';
import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';
import { SessionService } from '../services/session.service';
import { RouterLink } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { PicturesBoxComponent } from "../templates/pictures-box/pictures-box.component";

@Component({
    selector: 'app-album-page',
    imports: [CommonModule, NgbModule, RouterLink, PicturesBoxComponent],
    templateUrl: './album-page.component.html',
    styleUrl: './album-page.component.less'
})
export class AlbumPageComponent implements OnChanges {
  @Input() year!: string;
  album: any = { years: [], children: [] };
  figures: Array<any> = [];

  constructor(public authService: AuthService,
    private sessionService: SessionService,
    private webService: WebService,
    private utilService: UtilService) { }

  async ngOnChanges() {
    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true);
    await this.loadAlbum();
  }

  async loadAlbum() {
    const ftitle = this.sessionService.data.config.imgalt;

    if (this.year == '0') {
      this.album.years = [];
      this.album.children = [];
      const pdata = { ...this.sessionService.data.fpalbums };

      let yeartitle = this.sessionService.data.config.school ? "سال تحصيلی " : "سال ";
      for (let i = 0; i < pdata.years.length; i++) {
        let ynum = pdata.years[i].num;
        if (this.sessionService.data.config.school) {
          const idx = (ynum.length / 2);
          ynum = ynum.slice(idx) + "-" + ynum.slice(0, idx);
        }
        let year = { title: (yeartitle + ynum), children: <any>[] };
        for (let j = 0; j < pdata.years[i].categories.length; j++) {
          let cat = pdata.years[i].categories[j];
          cat.link = "album/" + cat.id;
          cat.alt = ftitle + " : " + cat.title;
          cat.children = [];
          if (cat.logo) {
            if (!cat.logo.endsWith(".jpg") && !cat.logo.endsWith(".png")) {
              const logo = "../T/" + this.sessionService.data.config.tp + "/Album/" + cat.id + "/" + cat.logo + ".jpg";
              cat.logo = this.utilService.getFilePath(logo);
            }
            year.children.push(cat);
          }
        }
        if (year.children.length > 0) {
          this.album.years.push(year);
        }
      }
    }
    else {
        const response = await this.webService.getAlbumData(this.year);
        this.figures = [];
        let figures = [];
        if (response.entity) {
          const pdata = response.entity;
          for (let j = 0; j < pdata.pics.length; j++) {
            let pic = pdata.pics[j];
            let pcaption: string = pic.title;
            const psrc: string = this.utilService.getFilePath(pic.img);
            const pthumb: string = this.utilService.getFilePath(pic.simg);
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
}
