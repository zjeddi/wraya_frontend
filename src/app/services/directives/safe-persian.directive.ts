import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appSafePersian]',
  standalone: true
})
export class SafePersianDirective {

  constructor() { }

  @HostListener("keyup", ["$event"]) onKeyup(e: KeyboardEvent) {
    let target = e.target as HTMLInputElement;
    target.value = target.value.replace(/ک/g, 'ك').replace(/ی/g, 'ي');
  }
}
