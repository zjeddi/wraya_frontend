import { Component, OnInit } from '@angular/core';
import { SessionService } from '../../../services/session.service';
import { IconsModule } from './../../icons/icons.module';
import { Router } from '@angular/router';
import { ConstantService } from '../../../services/constant.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer-menu',
  imports: [IconsModule, CommonModule],
  templateUrl: './footer-menu.component.html',
  styleUrl: './footer-menu.component.less'
})
export class FooterMenuComponent implements OnInit {
  album: boolean = false;
  news: boolean = true;
  today: boolean = true;
  menu: boolean = true;
  contact: Boolean = true;

  constructor(private router: Router, 
    private constantService: ConstantService,
    public sessionService: SessionService) { }

  ngOnInit() {
    this.album = (this.sessionService.data.appItems.indexOf("آلبوم") >= 0);
    this.router.navigate(['app/menu']);
  }

  menuClick() {
    this.router.navigate(['app/menu']);
  }

  todayClick() {
    this.router.navigate(['app/today']);
    this.sessionService.resetNotification("today");
  }

  newsClick() {
    this.router.navigate([this.constantService.links.fpNewsLink]);
    this.sessionService.resetNotification("news");
  }

  albumClick() {
    this.router.navigate(['album/0']);
    this.sessionService.resetNotification("album");
  }

  contactClick() {
    this.router.navigate(['app/contact']);
  }
}
