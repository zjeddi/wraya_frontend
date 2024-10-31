import { ConstantService } from './../../services/constant.service';
import { UtilService } from './../../services/util.service';
import { SecurityService } from './../../services/security.service';
import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user.model';
import { FormsModule, NgForm } from '@angular/forms';
import { IconsModule } from './../icons/icons.module';
import { BootstrapIconsModule } from 'ng-bootstrap-icons';
import { NgbModal, NgbModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
    selector: 'app-login-bar',
    standalone: true,
    templateUrl: './login-bar.component.html',
    styles: ``,
    imports: [CommonModule, FormsModule, IconsModule, BootstrapIconsModule, NgbModule]
})
export class LoginBarComponent {

	modalService = inject(NgbModal);
  formVisible: boolean = false;
  linksData: string = "";
  user: User = new User();
  errortries: number = 0;
  passwordChanged: boolean = false;
  oldPass: string = "";
  newPass: string = "";
  repeatPass: string = "";
  
  constructor(public authService: AuthService,
    private utilService: UtilService,
    private constantService: ConstantService,
    private securityService: SecurityService) { }

  logout() {
    this.authService.logout();
  }

  resetPassForm() {
    this.oldPass = "";
    this.newPass = "";
    this.repeatPass = "";
    this.passwordChanged = false;
  }

  async changePassword(form: NgForm) {
    if (form.valid) {
      if (this.oldPass != this.authService.user.pass) {
        this.utilService.modalAlert(this.constantService.messages.wrongPassword, "danger", false);
      } else {
        if (this.newPass == this.repeatPass) {
          if (this.oldPass != this.newPass) {
            if (this.securityService.strength(this.newPass) > 0) {
              let res = await this.authService.changePass(this.oldPass, this.newPass);
            } else {
              this.utilService.modalAlert(this.constantService.messages.weekPassword, "danger", false);
            }
          } else {
            this.utilService.modalAlert("گذرواژه نميتواند همان گذرواژه فعلی باشد!", "danger", false);
          }
        } else {
          this.utilService.modalAlert(this.constantService.messages.unmatchPassword, "danger", false);
        }
      }
      this.oldPass = "";
      this.newPass = "";
      this.repeatPass = "";
    }
  }
    
  async login() {
    const res = await this.authService.login(this.user.uname, this.user.pass);
    this.user.uname = "";
    this.user.pass = "";
    this.toggleFormVisible();
  }

  changePass(passwordModal: any) {
    this.resetPassForm();
    this.modalService.open(passwordModal, { size: 'lg' });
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