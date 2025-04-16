import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { MashahirItem } from '../../models/mashahir-item.model';

@Component({
    selector: 'app-mashahir-box',
    imports: [CommonModule],
    templateUrl: './mashahir-box.component.html',
    styleUrl: './mashahir-box.component.less'
})
export class MashahirBoxComponent {
  @Input() mashahir: MashahirItem = new MashahirItem();
}
