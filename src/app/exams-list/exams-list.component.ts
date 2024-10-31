import { ScreenMode } from './../enums/ScreenMode';
import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { DeviceService } from '../services/device.service';
import { NoItemFoundComponent } from "../templates/no-item-found/no-item-found.component";
import { ExamItem } from '../models/exam/exam-item.model';

@Component({
    selector: 'app-exams-list',
    standalone: true,
    templateUrl: './exams-list.component.html',
    styles: ``,
    imports: [CommonModule, NoItemFoundComponent]
})
export class ExamsListComponent {
  constructor(private deviceService: DeviceService) { }
  exams: Array<ExamItem> = [];
  screenMode: ScreenMode = ScreenMode.EXTRA_SMALL;
  @Input() type: string = "";

  ngOnInit() {  
    this.screenMode = this.deviceService.screenMode;
  }  

  loadExam(row: number) {
    throw new Error('Method not implemented.');
  }
}
