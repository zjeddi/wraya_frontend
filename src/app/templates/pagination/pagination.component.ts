import { IconsModule } from './../icons/icons.module';
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaginationData } from '../../models/pagination-data.model';
import { RouterLink } from '@angular/router';
import { BootstrapIconsModule } from 'ng-bootstrap-icons';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [ CommonModule, RouterLink, IconsModule, BootstrapIconsModule ],
  templateUrl: './pagination.component.html',
  styles: `bi { width: 30px; height: 30px }`
})
export class PaginationComponent {
  @Input() info!: PaginationData;
}
