import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { AdvItem } from '../../models/adv-item.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-adv-box',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './adv-box.component.html',
  styles: ``
})
export class AdvBoxComponent {
  @Input() items: Array<AdvItem> = [];
}
