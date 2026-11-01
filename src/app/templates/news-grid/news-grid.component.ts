import { SlicePipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PaginationComponent } from "../pagination/pagination.component";
import { PaginationData } from '../../models/pagination-data.model';

@Component({
  selector: 'news-grid',
  imports: [
    RouterLink,
    SlicePipe,
    PaginationComponent
],
  templateUrl: './news-grid.component.html',
  styleUrl: './news-grid.component.css'
})
export class NewsGridComponent {
  @Input() contents: Array<any> = [];
  @Input() pagination: boolean = false;
  @Input() paging!: PaginationData;
}
