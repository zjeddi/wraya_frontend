import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { MashahirItem } from '../../models/mashahir-item.model';

@Component({
  selector: 'app-mashahir-box',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mashahir-box.component.html',
  styles: ``
})
export class MashahirBoxComponent {
  @Input() mashahir: MashahirItem = new MashahirItem();
}
