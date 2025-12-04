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
import { LibGroup } from '../models/lib-group.model';
import { DeviceService } from '../services/device.service';

@Component({
    selector: 'app-lib-page',
    templateUrl: './lib-page.component.html',
    styleUrl: './lib-page.component.less',
    imports: [CommonModule, NoItemFoundComponent, FormsModule, PaginationComponent, IconsModule, RouterLink]
})

export class LibPageComponent implements AfterViewInit, OnChanges {
  @Input() type!: string;
  @Input() cat!: string;
  @Input() search!: string;
  @Input() page!: string;
  library: LibResponse = new LibResponse();
  subject: string = "Title";
  text: string = "";
  paging: PaginationData = new PaginationData();
  itemsreceived: boolean = false;
  groups: Array<LibGroup> = [];
  typecode: number = 0;
  screenMode: string = "";

  constructor(private router: Router, 
    private deviceService: DeviceService,
    private webService: WebService,
    private sessionService: SessionService,
    private utilService: UtilService) { }

  searchLibrary() {
    this.router.navigate(["/lib/" + this.type + "/" + this.subject + "/" + this.text + "/0"]);
  }

  async ngOnChanges() {
    this.screenMode = this.deviceService.screenMode;

    this.itemsreceived = false;
    this.typecode = (this.type === "book") ? 0 : 1;
    this.groups = this.sessionService.data.libGroups.filter((group) => group.type === this.typecode);
    this.library.items = [];
 
    if (this.cat !== "no" || this.search !== "no") {
      const response = await this.webService.getLibItems(this.type, this.cat, this.search, this.page);
      this.itemsreceived = true;
      if (response.entity) {
          const pdata = response.entity;
          const currentPage = parseInt(this.page);
          for (let i = 0; i < pdata.items.length; i++) {
              const book = pdata.items[i];
              this.library.items.push(book);
          }

          this.paging.count = pdata.pages;
          this.paging.current = currentPage;
          this.paging.base = "/lib/" + this.type + "/" + this.cat + "/" + this.search + "/";

      } else {
        await this.utilService.modalError(response.message, "danger", false);
      }
    }
  }

  ngAfterViewInit() {
    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true);
  }

  download (link: string) {
    if (link) {
        window.open(link, "_blank", "toolbar=yes,scrollbars=yes,resizable=yes,width=500,height=500");
    }
  }

  link(group:string): string {
    return "/lib/" + this.type + "/EBGroup/" + group + "/0";
  }
}
