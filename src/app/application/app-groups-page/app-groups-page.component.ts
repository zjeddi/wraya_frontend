import { Component } from '@angular/core';
import { GroupsBoxComponent } from "../../templates/groups-box/groups-box.component";
import { SessionService } from '../../services/session.service';
import { GroupItem } from '../../models/group-item.model';

@Component({
  selector: 'app-groups-page',
  imports: [
    GroupsBoxComponent
  ],
  templateUrl: './app-groups-page.component.html',
  styleUrl: './app-groups-page.component.css'
})
export class AppGroupsPageComponent {
  groups!: Array<GroupItem>;

  constructor(private sessionService: SessionService) { }

  ngOnInit() {
    this.groups = this.sessionService.data.groups;
  }
}
