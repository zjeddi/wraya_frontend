import { Component, Input } from '@angular/core';
import { FriendItem } from '../../../models/friend-item.model';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'friends-box',
    imports: [
      RouterLink
    ],
    templateUrl: './friends-box.component.html',
    styleUrl: './friends-box.component.css'
})
export class FriendsBoxComponent {
  @Input() friends: Array<FriendItem> = [];
}
