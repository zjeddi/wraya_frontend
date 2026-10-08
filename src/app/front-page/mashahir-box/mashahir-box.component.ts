import { Component, Input } from '@angular/core';
import { MashahirItem } from '../../models/mashahir-item.model';

@Component({
    selector: 'mashahir-box',
    imports: [],
    templateUrl: './mashahir-box.component.html',
    styleUrl: './mashahir-box.component.css'
})
export class MashahirBoxComponent {
  @Input() mashahir: MashahirItem = new MashahirItem();
}
