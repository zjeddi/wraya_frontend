import { UtilService } from './../services/util.service';
import { WebService } from './../services/web.service';
import { CacheService } from './../services/cache.service';
import { ConstantService } from './../services/constant.service';
import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';
import { SessionService } from '../services/session.service';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { Lightbox, LightboxModule } from 'ngx-lightbox';
@Component({
  selector: 'app-album-page',
  standalone: true,
  imports: [ CommonModule, NgbModule, LightboxModule, RouterLink, RouterOutlet ],
  templateUrl: './album-page.component.html',
  styles: ``
})
export class AlbumPageComponent implements OnChanges {
  @Input() year!: string;
  years: Array<any> = [];
  album: any = { years: [], children: [], loadCat: 1, galleryicon: "", cat: "" };
  //figures: Array<{image: string, title: string, alt: string, thumbImage: string}> = [];
  figures: Array<{src: string, caption: string, thumb: string}> = [];

  constructor(private lightbox: Lightbox, 
    public authService: AuthService,
    private sessionService: SessionService,
    private constantService: ConstantService,
    private cacheService: CacheService,
    private webService: WebService,
    private utilService: UtilService
    ) {  }

  async ngOnChanges() {
    this.sessionService.setPageVisibleColumns(true, false, false, true, false, false, true);
    await this.loadAlbum();
  }

  open(index: number) {
    this.lightbox.open(this.figures, index, {showDownloadButton:true});
  }

  async loadAlbum() {
    this.album.galleryicon = this.constantService.images.imageGalleryIcon;

    let albumCacheData = this.cacheService.getAlbumData();
    if (this.year == '0') {
      //if (albumCacheData) {
      //    this.router.navigate(['album/x']);
      //  } else {
          let albums = this.sessionService.data.fpalbums;
          for (let i = 0; i < albums.length; i++) {
              let category = { link: "album/" + albums[i].id, title: albums[i].ftitle, setting: albums[i].setting };
              this.album.children.push(category);
          }
      //}
    }
    else {
      /*if (this.year === 'x' && albumCacheData) {
          this.album.years = albumCacheData;
          this.album.loadCat = 0;
      } */

      if (this.album.years.length === 0) {
          this.album.loadCat = (this.year === 'x') ? this.album.loadCat : 0;
          let response = await this.webService.getAlbumData(this.album.loadCat, this.year === 'x' ? '0' : this.year);
          if (response.entity) {
            let pdata = response.entity;

            var yeartitle = this.sessionService.data.config.school ? "سال تحصيلی " : "سال ";
            if (this.album.loadCat === 1) {
              for (let i = 0; i < pdata.years.length; i++) {
                let year = { title: (yeartitle + pdata.years[i].num), children: <any>[] };
                for (var j = 0; j < pdata.years[i].categories.length; j++) {
                  let cat = pdata.years[i].categories[j];
                  cat.link = "album/" + cat.id;
                  cat.children = [];
                  year.children.push(cat);
                }
                this.album.years.push(year);
              }
              this.cacheService.setAlbumData(this.album.years);
            }
            else {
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
            }
          } else {
            this.utilService.modalAlert(response.message, "danger", false);
          }
      }
    }
  }
}
