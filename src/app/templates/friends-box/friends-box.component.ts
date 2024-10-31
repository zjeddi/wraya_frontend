import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FriendItem } from '../../models/friend-item.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-friends-box',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './friends-box.component.html',
  styles: `app-friends-box { display: block }`
})
export class FriendsBoxComponent {

  @Input() friends: Array<FriendItem> = [];
}
