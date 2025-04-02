import { ConstantService } from './../../services/constant.service';
import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { GroupItem } from '../../models/group-item.model';
import { RouterLink, RouterOutlet } from '@angular/router';
import { bounceUpAnimation } from '../../services/animations';

@Component({
    selector: 'app-groups-box',
    imports: [CommonModule, RouterLink],
    templateUrl: './groups-box.component.html',
    styles: ``,
    animations: [bounceUpAnimation]
})
export class GroupsBoxComponent {
  constructor(public authService: AuthService, private constantService: ConstantService) { }

  @Input() groups: Array<GroupItem> = [];

  iconPath(icon: string) {
    return this.constantService.urls.iconUri + icon + ".png";
  }

  mouseLeave(gitem: GroupItem) {
    gitem.state = "inactive";
  }

  mouseOver(gitem: GroupItem) {
    gitem.state = "active";
  }
}
