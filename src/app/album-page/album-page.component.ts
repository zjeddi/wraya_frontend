import { UtilService } from './../services/util.service';
import { WebService } from './../services/web.service';
import { ConstantService } from './../services/constant.service';
import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';
import { SessionService } from '../services/session.service';
import { RouterLink } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ImageItem } from 'ng-gallery';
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
    private constantService: ConstantService,
    private webService: WebService,
    private utilService: UtilService) { }

  async ngOnChanges() {
    this.sessionService.setPageVisibleColumns(true, false, false, true, false, false, true);
    await this.loadAlbum();
  }

  async loadAlbum() {
    let ftitle = this.sessionService.data.config.imgalt;

    if (this.year == '0') {
      this.album.years = [];
      this.album.children = [];
      let pdata = { ...this.sessionService.data.fpalbums };

      var yeartitle = this.sessionService.data.config.school ? "سال تحصيلی " : "سال ";
      for (let i = 0; i < pdata.years.length; i++) {
        let year = { title: (yeartitle + pdata.years[i].num), children: <any>[] };
        for (let j = 0; j < pdata.years[i].categories.length; j++) {
          let cat = pdata.years[i].categories[j];
          cat.link = "album/" + cat.id;
          cat.alt = ftitle + " : " + cat.title;
          if (cat.logo) {
            if (!cat.logo.endsWith(".jpg")) {
              let logo = "../T/" + this.sessionService.data.config.tp + "/Album/" + cat.id + "/" + cat.logo + ".jpg";
              cat.logo = this.utilService.getFilePath(logo);
            }
          } else {
            cat.logo = this.constantService.images.imageGalleryIcon;
          }
          cat.children = [];
          year.children.push(cat);
        }
        this.album.years.push(year);
      }
    }
    else {
        let response = await this.webService.getAlbumData(this.year);
        this.figures = [];
        let figures = [];
        if (response.entity) {
          let pdata = response.entity;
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
            const figure = new ImageItem({ src: psrc, thumb: pthumb });
            figures.push(figure);
          }
          this.figures = this.utilService.clone(figures);
        } else {
          this.utilService.modalAlert(response.message, "danger", false);
        }
    }
  }
}
