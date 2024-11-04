import { ConstantService } from './../../services/constant.service';
import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { GroupItem } from '../../models/group-item.model';

@Component({
  selector: 'app-groups-box',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './groups-box.component.html',
  styles: ``
})
export class GroupsBoxComponent {
  constructor(public authService: AuthService, private constantService: ConstantService) { }

  @Input() groups: Array<GroupItem> = [];

  iconPath(icon: string) {
    return this.constantService.urls.iconUri + icon + ".png";
  }
}
