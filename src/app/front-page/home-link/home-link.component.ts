import { Component } from '@angular/core';
import { IconsModule } from '../../templates/icons/icons.module';
import { Router } from '@angular/router';

@Component({
  selector: 'home-link',
  imports: [
    IconsModule
  ],
  templateUrl: './home-link.component.html',
  styleUrl: './home-link.component.css'
})
export class HomeLinkComponent {
  constructor(private router: Router) { }

  goHome() {
    this.router.navigate(['firstpage']);
  }
}
