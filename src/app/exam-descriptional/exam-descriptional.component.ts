import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExamInfo } from '../models/exam/exam-info.model';

@Component({
  selector: 'app-exam-descriptional',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './exam-descriptional.component.html',
  styleUrl: './exam-descriptional.component.less'
})
export class ExamDescriptionalComponent {
  texam: ExamInfo = new ExamInfo();
}
