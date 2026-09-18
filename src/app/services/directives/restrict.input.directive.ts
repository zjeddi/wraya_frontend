import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appRestrictInput]',
  standalone: true
})
export class RestrictInputDirective {

  /**
   * Pass only the allowed characters.
   *
   * Examples:
   * appRestrictInput="0-9"
   * appRestrictInput="0-9."
   * appRestrictInput="A-Za-z"
   * appRestrictInput="A-Za-z0-9"
   */
  @Input('appRestrictInput')
  allowedChars = '';

  constructor(private el: ElementRef<HTMLInputElement>) {}

  @HostListener('input')
  onInput(): void {

    const input = this.el.nativeElement;

    if (!this.allowedChars) {
      return;
    }

    const regex = new RegExp(`[^${this.allowedChars}]`, 'g');

    const cleanedValue = input.value.replace(regex, '');

    if (cleanedValue !== input.value) {
      const cursorPosition = input.selectionStart ?? cleanedValue.length;

      input.value = cleanedValue;

      // Notify Angular (ngModel/FormControl)
      input.dispatchEvent(new Event('input', { bubbles: true }));

      // Restore caret position
      queueMicrotask(() => {
        const pos = Math.min(cursorPosition - 1, cleanedValue.length);
        input.setSelectionRange(pos, pos);
      });
    }
  }
}