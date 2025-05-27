import { SessionService } from './../../services/session.service';
import { ConstantService } from './../../services/constant.service';
import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { GroupItem } from '../../models/group-item.model';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-groups-box',
    imports: [CommonModule, RouterLink],
    templateUrl: './groups-box.component.html',
    styleUrl: './groups-box.component.less'
})
export class GroupsBoxComponent implements OnChanges {
  @Input() groups: Array<GroupItem> = [];
  @Input() className!: string;

  constructor(public authService: AuthService,
    private sessionService: SessionService, 
    private constantService: ConstantService) { }

  ngOnChanges() {
    let ftitle = this.sessionService.data.config.imgalt;
    for (let i = 0; i < this.groups.length; i++) {
      this.groups[i].alt = ftitle + " --- " + this.groups[i].title; 
    }
  }
  
  iconPath(icon: string) {
    return this.constantService.urls.iconUri + icon + ".png";
  }
}
