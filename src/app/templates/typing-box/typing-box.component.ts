import { Component, Input, OnChanges } from '@angular/core';
import { UtilService } from '../../services/util.service';
import { map } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-typing-box',
  templateUrl: './typing-box.component.html',
  styleUrl: './typing-box.component.less',
  imports: [AsyncPipe]
})
export class TypingBoxComponent implements OnChanges {
  @Input() notes!: Array<string>;
  words!: Array<any>;

  constructor(private utilService: UtilService
  ) { }

  ngOnChanges() {
    this.words = [];
    for (let i = 0; i < this.notes.length; i++) {
      let note = this.notes[i];
      if (note) {
        this.words.push(this.utilService
        .getTypewriterEffect([note])
        .pipe(map((text) => text)));
      }
    }
  }
}
