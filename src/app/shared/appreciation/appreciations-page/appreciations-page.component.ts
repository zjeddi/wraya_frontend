import { Component, inject, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { SessionService } from '../../../services/session.service';
import { AppreciationPageComponent } from "../appreciation-page/appreciation-page.component";

@Component({
  selector: 'appreciations-page',
  imports: [
    NgbModule, 
    AppreciationPageComponent
  ],
  templateUrl: './appreciations-page.component.html',
  styleUrl: './appreciations-page.component.css'
})
export class AppreciationsPageComponent implements OnInit {
  appreciations: any;
  signature: any;
  appreciationsTheme!: number;
  activeModal = inject(NgbActiveModal);

  constructor(private sessionService: SessionService) { }

  ngOnInit() {
    this.appreciations = this.sessionService.data.appreciations.items;
    this.signature = this.sessionService.data.config.maplinks.item1.title;
    this.appreciationsTheme = this.sessionService.data.config.appreciationTheme;
  }
}
