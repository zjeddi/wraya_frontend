import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaginationData } from '../models/pagination-data.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './pagination.component.html',
  styles: ``
})
export class PaginationComponent {
  @Input() info!: PaginationData;
}
