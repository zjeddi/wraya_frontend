import { Component, inject, Input, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SessionService } from '../../services/session.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { IconsModule } from '../../templates/icons/icons.module';

@Component({
    selector: 'app-pictures-box',
    imports: [CommonModule, IconsModule],
    templateUrl: './pictures-box.component.html',
    styleUrl: './pictures-box.component.less'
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
}
