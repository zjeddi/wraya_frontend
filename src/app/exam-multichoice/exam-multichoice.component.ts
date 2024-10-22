import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ExamInfo } from '../models/exam/exam-info.model';

@Component({
  selector: 'app-exam-multichoice',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './exam-multichoice.component.html',
  styleUrl: './exam-multichoice.component.less'
})
export class ExamMultichoiceComponent {
  texam: ExamInfo = new ExamInfo();
}
