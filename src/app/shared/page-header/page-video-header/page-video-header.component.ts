import { Component, ElementRef, Input, ViewChild } from '@angular/core';

@Component({
  selector: 'page-video-header',
  imports: [],
  templateUrl: './page-video-header.component.html',
  styleUrl: './page-video-header.component.css'
})
export class PageVideoHeaderComponent {
  @Input() src: string = "";
  @ViewChild('bgVideo') bgVideo!: ElementRef<HTMLVideoElement>;

  ngAfterViewInit() {
    const v = this.bgVideo.nativeElement;
    v.muted = true;
    v.play().catch(() => {});
  }
}
