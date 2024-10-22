import { ConstantService } from './../services/constant.service';
import { SessionService } from './../services/session.service';
import { WebService } from './../services/web.service';
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-staff-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './staff-page.component.html',
  styles: ``
})
export class StaffPageComponent {
  members: Array<any> = [];
  @Input() type!: string;

  constructor(public authService: AuthService, 
    private webService: WebService,
    private sessionService: SessionService,
    private constantService: ConstantService) {
  };

  async ngOnChanges() {
    await this.webService.getStaffList(this.type).subscribe(
      response => {
        let pdata = response.entity;
        for (let i = 0; i < pdata.length; i++) {
            let item = pdata[i];
            let member: any;
            member.id = item.id;
            member.link = "Teacher.aspx?TID=" + item.id + "#/THome";
            member.setting = item.setting;
            member.showLink = item.link;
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

  ngOnInit() {
    this.sessionService.setPageVisibleColumns(false, false, true, false, true);
  }
}
