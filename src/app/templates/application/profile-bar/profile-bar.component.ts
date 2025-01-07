import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IconsModule } from '../../icons/icons.module';

@Component({
  selector: 'app-profile-bar',
  imports: [IconsModule],
  templateUrl: './profile-bar.component.html',
  styleUrl: './profile-bar.component.less'
})
export class ProfileBarComponent {
  constructor(private router: Router) { }

  personClick() {
    this.router.navigate(['app/user']);
  }
}
