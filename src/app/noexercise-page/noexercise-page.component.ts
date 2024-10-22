import { PageControl } from './../models/common/page-control.model';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NoItemFoundComponent } from "../no-item-found/no-item-found.component";
import { TitleTextComponent } from "../title-text/title-text.component";
import { ExerciseData } from '../models/report/exercise-data.model';
import { WebService } from '../services/web.service';
import { SessionService } from '../services/session.service';

@Component({
    selector: 'app-noexercise-page',
    standalone: true,
    templateUrl: './noexercise-page.component.html',
    styles: ``,
    imports: [CommonModule, NoItemFoundComponent, TitleTextComponent]
})
export class NoexercisePageComponent {
  noexercise: Array<ExerciseData> = [];
  control: PageControl = new PageControl();

  constructor(private sessionService: SessionService, private webService: WebService) { }

  async ngOnInit() {
    this.sessionService.setPageVisibleColumns(false, false, true, false, true);
    this.control.msg = "گزارش عدم انجام تکليف درسی";
    this.control.msgtype = "text-info";
  
    await this.webService.getNoExercises().subscribe(
      response => {
        let pdata = response.entity;
        this.noexercise = pdata;
        this.control.itemsreceived = true;
      }
    );
  }
}
