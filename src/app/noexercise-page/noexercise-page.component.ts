import { UtilService } from './../services/util.service';
import { PageControl } from './../models/common/page-control.model';
import { CommonModule } from '@angular/common';
import { Component, OnInit, AfterViewInit } from '@angular/core';
import { NoItemFoundComponent } from "../templates/no-item-found/no-item-found.component";
import { TitleTextComponent } from "../templates/title-text/title-text.component";
import { ExerciseData } from '../models/report/exercise-data.model';
import { WebService } from '../services/web.service';
import { SessionService } from '../services/session.service';

@Component({
    selector: 'app-noexercise-page',
    templateUrl: './noexercise-page.component.html',
    styles: ``,
    imports: [CommonModule, NoItemFoundComponent, TitleTextComponent]
})
export class NoexercisePageComponent implements OnInit, AfterViewInit {
  noexercise: Array<ExerciseData> = [];
  control: PageControl = new PageControl();

  constructor(private utilService: UtilService, 
    private sessionService: SessionService,
    private webService: WebService) { }

  async ngOnInit() {
    this.noexercise = [];
    this.control.itemsreceived = false;
    this.control.msg = "گزارش عدم انجام تکليف درسی";
    this.control.msgtype = "text-primary";
  
    const response = await this.webService.getNoExercises();
    this.control.itemsreceived = true;
    if (response.entity) {
      const pdata = response.entity;
      this.noexercise = pdata;
    } else {
      await this.utilService.modalError(response.message, "danger", false);
    }
  }

  ngAfterViewInit()	{
    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true);
  }
}
