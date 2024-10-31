import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { VoteItem } from '../../models/vote-item.model';

@Component({
  selector: 'app-vote-box',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vote-box.component.html',
  styles: ``
})
export class VoteBoxComponent {
  @Input() vote: VoteItem = new VoteItem();

  sendVote() {
    throw new Error('Method not implemented.');
  }

  showVoteResult() {
    throw new Error('Method not implemented.');
  }
}
