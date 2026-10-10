import { Component, Input } from '@angular/core';
import { AlbumListComponent } from "./album-list/album-list.component";
import { PictureListComponent } from './picture-list/picture-list.component';

@Component({
    selector: 'album-page',
    imports: [
    AlbumListComponent,
    PictureListComponent
],
    templateUrl: './album-page.component.html',
    styleUrl: './album-page.component.css'
})
export class AlbumPageComponent {
  @Input() year!: string;
}
