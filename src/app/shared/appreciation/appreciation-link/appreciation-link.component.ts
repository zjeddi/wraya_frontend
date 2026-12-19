import { Component, inject } from '@angular/core';
import { IconsModule } from './../../icons/icons.module';
import { SessionService } from '../../../services/session.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AppreciationsPageComponent } from '../appreciations-page/appreciations-page.component';

@Component({
  selector: 'appreciation-link',
  imports: [
    IconsModule
  ],
  templateUrl: './appreciation-link.component.html',
  styleUrl: './appreciation-link.component.css'
})
export class AppreciationLinkComponent {
  modalService = inject(NgbModal);

  constructor(public sessionService: SessionService) { }
  
  close() {
    this.sessionService.data.appreciations.visible = false;
  }

  async displayAppreciations() {
    this.close();
    await this.modalService.open(AppreciationsPageComponent, { fullscreen: true, scrollable: false });
  }
}
