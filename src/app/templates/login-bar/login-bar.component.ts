import { UtilService } from './../../services/util.service';
import { CommonModule } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user.model';
import { FormsModule, NgForm } from '@angular/forms';
import { IconsModule } from './../icons/icons.module';
import { NgbModal, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { ConstantService } from '../../services/constant.service';
import { AllowInputDirective } from '../../services/directives/allow-input.directive';

@Component({
    selector: 'app-login-bar',
    templateUrl: './login-bar.component.html',
    styleUrl: './login-bar.component.less',
    imports: [CommonModule, FormsModule, IconsModule, NgbModule, AllowInputDirective]
})
export class LoginBarComponent {
  @Input() loginTitle!: string;
  hidePass: boolean = true;
	modalService = inject(NgbModal);
  formVisible: boolean = false;
  linksData: string = "";
  user: User = new User();
  errortries: number = 0;
  
  constructor(public authService: AuthService,
    private constantService: ConstantService,
    private utilService: UtilService,
  ) { }

  logout() {
    this.toggleFormVisible();
    this.authService.logout();
  }

  async login(form: NgForm) {
    if (form.valid) { 
      const result = await this.authService.login(this.user.uname, this.user.pass);
      if (result) {
        const greeting = this.authService.user.name + " " + this.authService.user.family + " خوش آمديد";
        this.toggleFormVisible();
        await this.utilService.modalAlert(greeting, "success", false);
        this.user.uname = "";
        this.user.pass = "";
      } else {
        this.toggleFormVisible();
        await this.utilService.modalAlert(this.constantService.messages.wrongLogin, "danger", false);
      }
    }
  }

  changePass() {
    this.toggleFormVisible();
    this.modalService.open(ChangePasswordComponent, { size: 'md' });
  }

  greeting() {
    const userTitle = this.authService.authenticated ? (this.authService.user.name + " " + this.authService.user.family) : this.loginTitle;
    return userTitle;
  }
  
  toggleFormVisible() {
    this.formVisible = ! this.formVisible;
  }

  togglePasswordVisibility() {
    this.hidePass = !this.hidePass;
  }  
}