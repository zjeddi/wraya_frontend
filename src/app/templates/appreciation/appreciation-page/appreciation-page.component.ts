import { UtilService } from './../../../services/util.service';
import { Component, Input, OnChanges } from '@angular/core';
import { SessionService } from '../../../services/session.service';
import { HtmBoxComponent } from "../../htm-box/htm-box.component";

@Component({
  selector: 'app-appreciation-page',
  imports: [HtmBoxComponent],
  templateUrl: './appreciation-page.component.html',
  styleUrl: './appreciation-page.component.less'
})
export class AppreciationPageComponent implements OnChanges {
  @Input() title!: string;
  @Input() context!: string;
  @Input() signature!: string;
  stamp!: string;
  htm!: string;

  constructor(private sessionService: SessionService,
              private utilService: UtilService) { }
    
  ngOnChanges() {
    this.htm = this.utilService.nextlinetoBR(this.context);
    let tp = this.sessionService.data.config.tp;
    let stampUrl = this.utilService.getFilePath("../T/" + tp + "/stamp.gif");
    this.utilService.checkIfImageExists(stampUrl, (exists: any) => {
      if (exists) {
        let rand = Math.floor(Math.random() * 100) % 100;
        this.stamp = stampUrl + "?id=" + rand;
      }
    });
  }
}
