import { ConstantService } from './../services/constant.service';
import { WebService } from './../services/web.service';
import { AfterViewInit, Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';
import { UtilService } from '../services/util.service';
import { StaffItem } from '../models/staff-item.model';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-staff-page',
  standalone: true,
  imports: [CommonModule, NgbModule],
  templateUrl: './staff-page.component.html',
  styles: `.StaffList {text-align: center} 
  .card{border-radius: 7px; display: inline-block; margin: 20px; width: 190px; height: 400px; max-height: 400px; overflow: hidden} 
  .img_div {
    overflow: hidden;
    height: 220px;
    width: 100%;
  }
  img{width: 100%}`
})
export class StaffPageComponent implements OnChanges, AfterViewInit {
  members: Array<StaffItem> = [];
  @Input() type!: string;

  constructor(public authService: AuthService, 
    private webService: WebService,
    private utilService: UtilService,
    private constantService: ConstantService) {
  };

  async ngOnChanges() {
    this.members = [];
    await this.webService.getStaffList(this.type).subscribe(
      response => {
        const pdata = response.entity;
        for (let i = 0; i < pdata.length; i++) {
            const item = pdata[i];
            let member = new StaffItem();
            member.id = item.id;
            member.setting = item.setting;
            member.image = item.image;
            if (!member.image) {
                member.image = this.constantService.images.emptyImage;
            } else {
                member.image = "data:image/jpeg;base64," + member.image;
            }
            member.name = item.name;
            member.family = item.family;
            member.comment = item.comment;
            this.members.push(member);
        };
      });
  }

  ngAfterViewInit() {
    this.utilService.setPageVisibleColumns(false, false, true, false, false);
  }
}
