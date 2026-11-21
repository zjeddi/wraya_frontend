import { ConstantService } from './../services/constant.service';
import { WebService } from './../services/web.service';
import { AfterViewInit, Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { UtilService } from '../services/util.service';
import { StaffItem } from '../models/staff-item.model';
import { SessionService } from '../services/session.service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'staff-page',
    imports: [
      CommonModule,
      RouterLink
    ],
    templateUrl: './staff-page.component.html',
    styleUrl: './staff-page.component.css'
})
export class StaffPageComponent implements OnChanges, AfterViewInit {
  members: Array<StaffItem> = [];
  @Input() type: string = "";
  memberLink: boolean = false;

  constructor(private router: Router, 
    public authService: AuthService, 
    private webService: WebService,
    private utilService: UtilService,
    private sessionService: SessionService,
    private constantService: ConstantService) {
  };

  async ngOnChanges(changes: SimpleChanges) {
    if (changes['type']) {
      this.memberLink = this.sessionService.data.config.teacherSiteActive;
      this.members = [];
      let members = [];
      const response = await this.webService.getStaffList(this.type);
      if (response.entity) {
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
              member.title = item.title;
              member.comment = item.comment;
              members.push(member);
          }
          this.members = this.utilService.clone(members);
      } else {
        await this.utilService.modalError(response.message, "danger", false);
      }
    }
  }

  ngAfterViewInit() {
    this.sessionService.setPageVisibleColumns(true, true, false, true, false, true, true, true);
  }

  memberClick(member: StaffItem) {
    if (this.memberLink) {
      this.router.navigate(["group/" + member.id]);
    }
  }

  async memberComments(member: StaffItem) {
    const comment = member.comment.trim();
    if (comment) {
      let commentTxt = comment.replace(/<[^>]+>/g, '');
      if (commentTxt.startsWith("http")) {
        window.open(commentTxt);
      } else {
        const ptitle = member.name + " " + member.family;
        await this.utilService.modalHtm(ptitle, member.comment, true, "lg");
      }
    }
  }
}
