import { ConstantService } from './../services/constant.service';
import { UtilService } from './../services/util.service';
import { SecurityService } from '../services/security.service';
import { Component, Input, OnChanges } from '@angular/core';
import { SafeUrl } from '@angular/platform-browser';
import { SessionService } from '../services/session.service';

@Component({
  selector: 'app-frame',
  standalone: true,
  imports: [],
  templateUrl: './frame-page.component.html',
  styles: ``
})
export class FramePageComponent implements OnChanges{
  @Input() src: string = "";
  @Input() type: string = "";
  @Input() op: string = "";
  @Input() id: string = "";
  @Input() height: number = 0;
  safeUrl!: SafeUrl;

  constructor (private securityService: SecurityService,
    private constantService: ConstantService,
    private utilService: UtilService,
    private sessionService: SessionService) { }

  ngOnChanges() {
    this.sessionService.setPageVisibleColumns(true, false, false, true, false, false, true);
    let url = "";
    if (this.type === "form") {
      url = this.constantService.urls.webformUrl + "?op=" + this.op + "&formID=" + this.id;
    }
    this.safeUrl = this.utilService.getSafeUrl(url);
  }
}
