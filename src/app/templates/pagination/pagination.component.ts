import { IconsModule } from './../icons/icons.module';
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaginationData } from '../../models/pagination-data.model';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-pagination',
    imports: [CommonModule, RouterLink, IconsModule],
    templateUrl: './pagination.component.html',
    styleUrl: './pagination.component.less'
})
export class PaginationComponent {
  @Input() info!: PaginationData;
}
