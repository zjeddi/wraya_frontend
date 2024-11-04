import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appSafePersian]',
  standalone: true
})
export class SafePersianDirective {
  constructor(private el: ElementRef) {}

  @HostListener('window:keyup', ['$event'])
  onKeyUp(event: any) {
    this.el.nativeElement.value = this.el.nativeElement.value.replace(/ک/g, 'ك').replace(/ی/g, 'ي');
  }
}
