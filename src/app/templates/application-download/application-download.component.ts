import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-application-download',
  imports: [],
  templateUrl: './application-download.component.html',
  styleUrl: './application-download.component.less',
})
export class ApplicationDownloadComponent {
  @Input() sid: number = 0;
}
