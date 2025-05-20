import { Component, inject, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { SessionService } from '../../../services/session.service';
import { AppreciationPageComponent } from "../appreciation-page/appreciation-page.component";

@Component({
  selector: 'app-appreciations-page',
  imports: [NgbModule, AppreciationPageComponent],
  templateUrl: './appreciations-page.component.html',
  styleUrl: './appreciations-page.component.less'
})
export class AppreciationsPageComponent implements OnInit {
  appreciations: any;
  signature: any;
  appreciationsTheme: number = 0;
  activeModal = inject(NgbActiveModal);

  constructor(private sessionService: SessionService) { }

  ngOnInit() {
    this.appreciations = this.sessionService.data.appreciations.items;
    this.signature = this.sessionService.data.config.maplinks.item1.title;
    this.appreciationsTheme = this.sessionService.data.config.appreciationTheme;
  }

  close(arg0: string) {
    throw new Error('Method not implemented.');
  }
}
