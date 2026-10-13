import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[disable-right-click]',
  standalone: true
})
export class DisableRightClickDirective {
  @HostListener('contextmenu', ['$event'])
  onRightClick(event: any) {
    event.preventDefault();
  }
}
