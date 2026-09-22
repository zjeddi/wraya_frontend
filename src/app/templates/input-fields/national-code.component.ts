import { Component, forwardRef, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR
} from '@angular/forms';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';

@Component({
  selector: 'national-code',
  standalone: true,
  imports: [
    CommonModule,
    NgxMaskDirective
  ],
  providers: [
    provideNgxMask(),
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => NationalCodeComponent),
      multi: true
    }
  ],
  template: `
    <input
      mask="0000000000"
      [showMaskTyped]="showMaskTyped"
      [dropSpecialCharacters]="false"
      [class.is-invalid]="showError && !isValid && (touched || dirty)"
      class="form-control eobj"
      type="text"
      [required]="required"
      [readonly]="readonly"
      [disabled]="disabled"
      [value]="value"
      (input)="onInput($event)"
      (blur)="onBlur()"
    />
  `
})
export class NationalCodeComponent implements ControlValueAccessor {

  @Input() disabled = false;
  @Input() name!: string;
  @Input() required = false;
  @Input() readonly = false;
  @Input() showMaskTyped = true;
  @Input() showError = true;

  isValid = true;
  touched = false;
  dirty = false;

  private _value = '';

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: string | null): void {
    this._value = this.normalizeDigits(value || '');
    this.isValid = this.validateNumber(this._value);
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;

    let value = this.normalizeDigits(input.value);

    value = value.replace(/[^0-9]/g, '');

    if (value.length > 10) {
      value = value.substring(0, 10);
    }

    this._value = value;
    this.dirty = true;
    this.isValid = this.validateNumber(value);

    this.onChange(value);
  }

  onBlur(): void {
    this.touched = true;
    this.onTouched();
  }

  get value(): string {
    return this._value;
  }

  normalizeDigits(value: string): string {
    return value
      .replace(/[۰-۹]/g, d =>
        String(d.charCodeAt(0) - '۰'.charCodeAt(0))
      )
      .replace(/[٠-٩]/g, d =>
        String(d.charCodeAt(0) - '٠'.charCodeAt(0)
      ));
  }

  validateNumber(value: string): boolean {
    if (!value) {
      return !this.required;
    }

    return /^\d{10}$/.test(this.normalizeDigits(value));
  }
}