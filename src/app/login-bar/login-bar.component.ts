import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { User } from '../models/user.model';
import { MapLinks } from '../models/bootstrap/map-links.model';

@Component({
    selector: 'app-login-bar',
    standalone: true,
    templateUrl: './login-bar.component.html',
    styles: ``,
    imports: [CommonModule]
})
export class LoginBarComponent {
  formVisible: boolean = false;
  linksData: string = "";
  user: User = new User();
  errortries: number = 0;
  
  constructor(public authService: AuthService) { }

  logout() {
    this.authService.logout();
  }

  login() {
    this.authService.login(this.user.uname, this.user.pass);
  }

  changePass() {
    this.authService.changePass("", "");
  }

  greeting() {
    let userTitle = this.authService.authenticated ? (this.user.name + " " + this.user.family) : ("ورود به سايت");
    return userTitle;
  }
  
  toggleFormVisible() {
    this.formVisible = ! this.formVisible;
  }

  ngOnInit() {
    this.setMapLinks();
  }

  private setMapLinks() {
    /*let mapHtml = "";
    if (this.mapLinks.item0.link !== "") {
      mapHtml += "<a href='" + this.mapLinks.item0.link + "'>" + this.mapLinks.item0.title + " -> </a>";
    }
    if (this.mapLinks.item1.link != "") {
      mapHtml += "<a href='" + this.mapLinks.item1.link + "'>" + this.mapLinks.item1.title + " -> </a>";
    } else if (this.mapLinks.item1.title !== "") {
      mapHtml += this.mapLinks.item1.title;
    }
    if (this.mapLinks.item2.link != "") {
      mapHtml += "<a href='" + this.mapLinks.item2.link + "'>" + this.mapLinks.item2.title + " -> </a>";
    } else {
      mapHtml += this.mapLinks.item2.title;
    }

    this.linksData = mapHtml;*/
  }
}