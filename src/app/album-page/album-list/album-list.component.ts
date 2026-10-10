import { Component, Input, OnChanges } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { SessionService } from '../../services/session.service';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'album-list',
  imports: [
    NgbModule,
    RouterLink
  ],
  templateUrl: './album-list.component.html',
  styleUrl: './album-list.component.css'
})
export class AlbumListComponent implements OnChanges {
  @Input() year!: string;
  album: any = { years: [], children: [] };

  constructor(public authService: AuthService,
    private sessionService: SessionService) { }

  ngOnChanges() {
    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true);
    this.loadAlbum();
  }

  loadAlbum() {
    const ftitle = this.sessionService.data.config.imgalt;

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
            cat.logo = this.sessionService.getStgPath(cat.id + "/" + cat.logo + ".jpg", "album", "");
          }
          year.children.push(cat);
        }
      }
      if (year.children.length > 0) {
        this.album.years.push(year);
      }
    }
  }
}
