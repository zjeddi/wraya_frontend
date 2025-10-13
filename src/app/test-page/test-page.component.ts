import { Component } from '@angular/core';
import { ParallaxDirective } from "../services/directives/parallax.directive";

@Component({
  selector: 'app-test-page',
  imports: [ParallaxDirective],
  templateUrl: './test-page.component.html',
  styleUrl: './test-page.component.less'
})
export class TestPageComponent {

}
