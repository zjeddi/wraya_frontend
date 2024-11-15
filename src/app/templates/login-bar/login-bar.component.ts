import { UtilService } from './../../services/util.service';
import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user.model';
import { FormsModule, NgForm } from '@angular/forms';
import { IconsModule } from './../icons/icons.module';
import { NgbModal, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { ConstantService } from '../../services/constant.service';

@Component({
    selector: 'app-login-bar',
    standalone: true,
    templateUrl: './login-bar.component.html',
    styleUrl: './login-bar.component.less',
    imports: [CommonModule, FormsModule, IconsModule, NgbModule]
})
export class LoginBarComponent {

	modalService = inject(NgbModal);
  formVisible: boolean = false;
  linksData: string = "";
  user: User = new User();
  errortries: number = 0;
  
  constructor(public authService: AuthService,
    private constantService: ConstantService,
    private utilService: UtilService
  ) { }

  logout() {
    this.authService.logout();
  }

  async login(form: NgForm) {
    if (form.valid) { 
      const result = await this.authService.login(this.user.uname, this.user.pass);
      if (result) {
        const greeting = this.authService.user.name + " " + this.authService.user.family + " خوش آمديد";
        this.utilService.modalAlert(greeting, "success", false);
        this.user.uname = "";
        this.user.pass = "";
          this.toggleFormVisible();
      } else {
        this.utilService.modalAlert(this.constantService.messages.wrongLogin, "danger", false);
      }
    }
  }

  changePass() {
    this.modalService.open(ChangePasswordComponent, { size: 'md' });
  }

  greeting() {
    const userTitle = this.authService.authenticated ? (this.authService.user.name + " " + this.authService.user.family) : ("ورود به سايت");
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