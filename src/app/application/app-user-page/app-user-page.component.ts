import { Component, inject, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ChangePasswordComponent } from '../../templates/login-bar/change-password/change-password.component';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-app-user-page',
  imports: [],
  templateUrl: './app-user-page.component.html',
  styleUrl: './app-user-page.component.less'
})
export class AppUserPageComponent implements OnInit {
  modalService = inject(NgbModal);
  user: any;

  constructor(public authService: AuthService) { }
  
  ngOnInit() {
    this.user = this.authService.user;
  }

  changePass() {
    this.modalService.open(ChangePasswordComponent, { size: 'md' });
  }
}
