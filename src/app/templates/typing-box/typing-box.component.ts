import { Component, Input, OnChanges } from '@angular/core';
import { UtilService } from '../../services/util.service';
import { map } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'typing-box',
  templateUrl: './typing-box.component.html',
  styleUrl: './typing-box.component.css',
  imports: [
    AsyncPipe
  ]
})
export class TypingBoxComponent implements OnChanges {
  @Input() notes!: Array<string>;
  words!: any;

  constructor(private utilService: UtilService
  ) { }

  ngOnChanges() {
    this.words = this.utilService.getTypewriterEffect(this.notes).pipe(map((text) => text));
  }
}
