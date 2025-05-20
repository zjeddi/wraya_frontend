import { UtilService } from './../../../services/util.service';
import { Component, Input, OnChanges } from '@angular/core';
import { SessionService } from '../../../services/session.service';

@Component({
  selector: 'app-appreciation-page',
  imports: [],
  templateUrl: './appreciation-page.component.html',
  styleUrl: './appreciation-page.component.less'
})
export class AppreciationPageComponent implements OnChanges {
  @Input() title!: string;
  @Input() context!: string;
  @Input() signature!: string;
  stamp!: string;

  constructor(private sessionService: SessionService,
              private utilService: UtilService) { }
    
  ngOnChanges() {
    let tp = this.sessionService.data.config.tp;
    let stampUrl = this.utilService.getFilePath("../T/" + tp + "/stamp.gif");
    this.utilService.checkIfImageExists(stampUrl, (exists: any) => {
      if (exists) {
        this.stamp = stampUrl;
      }
    });
  }
}
