import { UtilService } from './../services/util.service';
import { PageControl } from './../models/common/page-control.model';
import { CommonModule } from '@angular/common';
import { Component, OnInit, AfterViewInit } from '@angular/core';
import { NoItemFoundComponent } from "../templates/no-item-found/no-item-found.component";
import { TitleTextComponent } from "../templates/title-text/title-text.component";
import { ExerciseData } from '../models/report/exercise-data.model';
import { WebService } from '../services/web.service';

@Component({
    selector: 'app-noexercise-page',
    standalone: true,
    templateUrl: './noexercise-page.component.html',
    styles: ``,
    imports: [CommonModule, NoItemFoundComponent, TitleTextComponent]
})
export class NoexercisePageComponent implements OnInit, AfterViewInit {
  noexercise: Array<ExerciseData> = [];
  control: PageControl = new PageControl();

  constructor(private utilService: UtilService, 
    private webService: WebService) { }

  async ngOnInit() {
    this.control.msg = "گزارش عدم انجام تکليف درسی";
    this.control.msgtype = "text-primary";
  
    await this.webService.getNoExercises().subscribe(
      response => {
        let pdata = response.entity;
        this.noexercise = pdata;
        this.control.itemsreceived = true;
      }
    );
  }

  ngAfterViewInit()	{
    this.utilService.setPageVisibleColumns(false, false, true, false, false);
  }
}
