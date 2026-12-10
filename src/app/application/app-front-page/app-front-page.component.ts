import { DeviceService } from './../../services/device.service';
import { Component } from '@angular/core';
import { FooterMenuComponent } from "../components/footer-menu/footer-menu.component";
import { RouterOutlet } from "@angular/router";
import { BakBarComponent } from "../components/bak-bar/bak-bar.component";
import { ProfileBarComponent } from "../components/profile-bar/profile-bar.component";
import { TitleBarComponent } from "../components/title-bar/title-bar.component";
import { CommonModule } from '@angular/common';
import { SpinnerService } from '../../services/spinner.service';
import { SessionService } from '../../services/session.service';
import { DisableRightClickDirective } from '../../services/directives/disable-right-click.directive';
import { SpinnerComponent } from "../../templates/spinner/spinner.component";

@Component({
  selector: 'app-front-page',
  imports: [
    FooterMenuComponent,
    RouterOutlet,
    BakBarComponent,
    ProfileBarComponent,
    TitleBarComponent,
    DisableRightClickDirective,
    CommonModule,
    SpinnerComponent
],
  templateUrl: './app-front-page.component.html',
  styleUrl: './app-front-page.component.css'
})
export class AppFrontPageComponent {
  maxWidth!: string;
  maxHeight!: string;

  constructor(
    public spinnerService: SpinnerService,
    private deviceService: DeviceService,
    public sessionService: SessionService) {
  }

  async ngOnInit() {  
      this.maxHeight = (this.deviceService.screenHeight - 70).toString() + "px";
      this.maxWidth = (this.deviceService.screenWidth - 60).toString() + "px";
  }

}
