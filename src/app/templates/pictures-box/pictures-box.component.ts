import { Component, inject, Input, TemplateRef } from '@angular/core';
import { SessionService } from '../../services/session.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { IconsModule } from '../../templates/icons/icons.module';

@Component({
    selector: 'pictures-box',
    imports: [
      IconsModule
    ],
    templateUrl: './pictures-box.component.html',
    styleUrl: './pictures-box.component.css'
})
export class PicturesBoxComponent {
	private modalService = inject(NgbModal);
  @Input() figures: Array<any> = [];
  ftitle: string = "رايامدرسه";
  index: number = 0;
  hideHomeLink!: boolean;

  constructor(private sessionService: SessionService) {
    this.ftitle = this.sessionService.data.config.imgalt;
  }

  async openFullscreen(content: TemplateRef<any>, index: number) {
    this.hideHomeLink = this.sessionService.data.config.hideHomeLink;
    this.sessionService.data.config.hideHomeLink = true;
    this.index = index;
		const modalRef = await this.modalService.open(content, { fullscreen: true });
    modalRef.result.then(
      (result) => {
        this.sessionService.data.config.hideHomeLink = this.hideHomeLink;
      },
      (reason) => {
        this.sessionService.data.config.hideHomeLink = this.hideHomeLink;
      }
    );
  }

  left() {
    this.index--;
  }
  
  right() {
    this.index++;
  }

  getFileName(url: string): string {
      return url.substring(url.lastIndexOf('/') + 1).split('?')[0] || 'image';
  }
}
