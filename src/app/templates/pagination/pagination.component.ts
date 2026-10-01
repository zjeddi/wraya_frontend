import { IconsModule } from './../icons/icons.module';
import { Component, Input } from '@angular/core';
import { PaginationData } from '../../models/pagination-data.model';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'pagination',
    imports: [
      RouterLink, 
      IconsModule
    ],
    templateUrl: './pagination.component.html',
    styleUrl: './pagination.component.css'
})
export class PaginationComponent {
  @Input() info!: PaginationData;
}
