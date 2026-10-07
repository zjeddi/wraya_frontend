import { AuthService } from '../../../services/auth.service';
import { Component, inject } from '@angular/core';
import { NgbActiveModal, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { WebService } from '../../../services/web.service';
import { UtilService } from '../../../services/util.service';
import { ConstantService } from '../../../services/constant.service';
import { SecurityService } from '../../../services/security.service';
import { NgForm, FormsModule } from '@angular/forms';
import { IconsModule } from '../../icons/icons.module';
import { PasswordInputComponent } from '../../input-fields/password-input.component';

@Component({
    selector: 'change-password',
    imports: [
      NgbModule, 
      FormsModule, 
      IconsModule,
      PasswordInputComponent
    ],
    templateUrl: './change-password.component.html',
    styleUrl: './change-password.component.css'
})
export class ChangePasswordComponent {
  passwordChanged: boolean = false;
  oldPass: string = "";
  newPass: string = "";
  repeatPass: string = "";
  activeModal = inject(NgbActiveModal);
  hidePass1: boolean = true;
  hidePass2: boolean = true;
  hidePass3: boolean = true;

  constructor(private utilService: UtilService,
    private authService: AuthService,
    private webService: WebService,
    private constantService: ConstantService,
    private securityService: SecurityService) { }

    resetPassForm(passChanged: boolean) {
    this.oldPass = "";
    this.newPass = "";
    this.repeatPass = "";
    this.passwordChanged = false;
  }

  async changePassword(form: NgForm) {
    if (form.valid) {
      if (this.oldPass != this.authService.user.pass) {
        await this.utilService.modalAlert(this.constantService.messages.wrongPassword, "danger", false);
      } else {
        if (this.newPass == this.repeatPass) {
          if (this.oldPass != this.newPass) {
            if (this.securityService.strength(this.newPass) > 0) {
              if (this.securityService.strength(this.newPass) === 0) {
                await this.utilService.modalAlert(this.constantService.messages.weekPassword, "danger", false);
              }
              else {
                const opass = this.securityService.encrypt(this.oldPass);
                const npass = this.securityService.encrypt(this.newPass);
                const response = await this.webService.changePass(opass, npass);
                if (response.entity) {
                  this.authService.user.pass = this.newPass;
                  await this.utilService.modalAlert(this.constantService.messages.success, "success", false);
                  this.activeModal.close();
                } else {
                  await this.utilService.modalError(response.message, "danger", false);
                }
              }
            } else {
              await this.utilService.modalAlert(this.constantService.messages.weekPassword, "danger", false);
            }
          } else {
            await this.utilService.modalAlert(this.constantService.messages.oldPassword, "danger", false);
          }
        } else {
          await this.utilService.modalAlert(this.constantService.messages.unmatchPassword, "danger", false);
        }
      }
      this.resetPassForm(this.passwordChanged);
    }
  }
    
  togglePasswordVisibility(num: number) {
    if (num === 1) {
      this.hidePass1 = !this.hidePass1;
    } else if (num === 2) {
        this.hidePass2 = !this.hidePass2;
    } else {
      this.hidePass3 = !this.hidePass3;
    }
  }
}
