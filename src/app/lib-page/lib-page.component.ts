import { SessionService } from './../services/session.service';
import { UtilService } from './../services/util.service';
import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, Input, OnChanges } from '@angular/core';
import { LibResponse } from '../models/library/lib-response.model';
import { NoItemFoundComponent } from "../templates/no-item-found/no-item-found.component";
import { FormsModule, NgForm } from '@angular/forms';
import { PaginationData } from '../models/pagination-data.model';
import { WebService } from '../services/web.service';
import { PaginationComponent } from "../templates/pagination/pagination.component";
import { Router, RouterLink } from '@angular/router';
import { IconsModule } from '../templates/icons/icons.module';

@Component({
    selector: 'app-lib-page',
    standalone: true,
    templateUrl: './lib-page.component.html',
    styleUrl: './lib-page.component.css',
    imports: [CommonModule, NoItemFoundComponent, FormsModule, PaginationComponent, IconsModule, RouterLink]
})

export class LibItemsComponent implements AfterViewInit, OnChanges {
  @Input() type!: string;
  @Input() cat!: string;
  @Input() search!: string;
  @Input() page!: string;
  library: LibResponse = new LibResponse();
  subject: string = "All";
  text: string = "";
  paging: PaginationData = new PaginationData();
  itemsreceived: boolean = false;
  groups: Array<any> = [];
  typecode: number = 0;

  constructor(private router: Router, 
    private webService: WebService,
    private sessionService: SessionService,
    private utilService: UtilService) { }

  searchLibrary() {
    this.router.navigate(["Lib/" + this.type + "/" + this.subject + "/" + this.text + "/0"]);
  }

  async ngOnChanges() {
    this.typecode = (this.type === "Book") ? 0 : 1;
    this.groups = this.sessionService.data.libGroups;
  
    if (this.cat !== "no" || this.search !== "no") {
      await this.webService.getLibItems(this.type, this.cat, this.search, this.page).subscribe(
        response => {
          let pdata = response.entity;
          let currentPage = parseInt(this.page);
          for (let i = 0; i < pdata.items.length; i++) {
              let book = pdata.items[i];
              this.library.items.push(book);
          }

          this.paging.count = pdata.pages;
          this.paging.current = currentPage;
          this.paging.base = "/Lib/" + this.type + "/" + this.cat + "/" + this.search + "/";

          this.itemsreceived = true;
        }
      );
    }
  }

  ngAfterViewInit() {
    this.utilService.setPageVisibleColumns(false, false, true, false, false);
  }

  download (link: string) {
    if (link) {
        window.open(link, "_blank", "toolbar=yes,scrollbars=yes,resizable=yes,width=500,height=500");
    }
  };
}
