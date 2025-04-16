import { ConstantService } from './../../services/constant.service';
import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { GroupItem } from '../../models/group-item.model';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-groups-box',
    imports: [CommonModule, RouterLink],
    templateUrl: './groups-box.component.html',
    styleUrl: './groups-box.component.less'
})
export class GroupsBoxComponent {
  @Input() groups: Array<GroupItem> = [];
  @Input() className!: string;

  constructor(public authService: AuthService, private constantService: ConstantService) { }

  iconPath(icon: string) {
    return this.constantService.urls.iconUri + icon + ".png";
  }
}
