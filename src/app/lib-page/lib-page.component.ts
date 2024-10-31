import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { LibResponse } from '../models/library/lib-response.model';
import { NoItemFoundComponent } from "../templates/no-item-found/no-item-found.component";

@Component({
    selector: 'app-lib-page',
    standalone: true,
    templateUrl: './lib-page.component.html',
    styles: ``,
    imports: [CommonModule, NoItemFoundComponent]
})

export class LibItemsComponent {
  library: LibResponse = new LibResponse();

  searchLibrary() {
    throw new Error('Method not implemented.');
  }
}
