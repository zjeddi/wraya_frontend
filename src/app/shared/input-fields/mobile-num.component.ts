import { Component, forwardRef, Input, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';

@Component({
  selector: 'mobile-num',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NgxMaskDirective
  ],
  providers: [
    provideNgxMask(),
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MobileNumComponent),
      multi: true
    }
  ],
  template: `
    <input
      mask="00000000000"
      [showMaskTyped]="showMaskTyped"
      [dropSpecialCharacters]="false"
      type="text"
      class="form-control eobj"
      [class.is-invalid]="showError && !isValid && (touched || dirty)"
      [name]="name"
      [ngModel]="value"
      [placeholder]="placeholder"
      (ngModelChange)="onValueChange($event)"
      (blur)="onBlur()"
      [disabled]="disabled"
      [required]="required"
    />
  `
})
export class MobileNumComponent implements ControlValueAccessor {

  @Input() disabled = false;
  @Input() placeholder: string = '';
  @Input() required = false;
  @Input() name!: string;

  @Input() showMaskTyped = true;
  @Input() showError = true;
  @Input() showValidMessage = false;

  @Input() errorMessage =
    'لطفا شماره همراه صحيحی را وارد نماييد';

  private _value = '';

  isValid = true;
  touched = false;
  dirty = false;

  onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  constructor(private cdr: ChangeDetectorRef) {}

  get value(): string {
    return this._value;
  }

  set value(val: string) {
    this._value = this.normalizeDigits(val || '');
    this.isValid = this.validateNumber(this._value);
  }

  /**
   * Converts Persian and Arabic digits to English digits.
   *
   * ۰۹۱۲۳۴۵۶۷۸۹ -> 09123456789
   * ٠٩١٢٣٤٥٦٧٨٩ -> 09123456789
   */
  normalizeDigits(value: string): string {
    return value
      .replace(/[۰-۹]/g, d =>
        String(d.charCodeAt(0) - '۰'.charCodeAt(0))
      )
      .replace(/[٠-٩]/g, d =>
        String(d.charCodeAt(0) - '٠'.charCodeAt(0))
      );
  }

  /**
   * Valid Iranian mobile number:
   *
   * 09123456789
   */
  validateNumber(value: string): boolean {
    if (!value) {
      return !this.required;
    }

    const normalized = this.normalizeDigits(value);

    return /^09\d{9}$/.test(normalized);
  }

  onValueChange(value: string): void {
    this.dirty = true;

    // Normalize Persian/Arabic digits.
    value = this.normalizeDigits(value);

    this.value = value;

    this.onChange(this.value);

    this.cdr.detectChanges();
  }

  onBlur(): void {
    this.touched = true;
    this.onTouched();

    this.isValid = this.validateNumber(this.value);

    this.cdr.detectChanges();
  }

  writeValue(value: string | null | undefined): void {
    this.value = value || '';
    this.cdr.detectChanges();
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    this.cdr.detectChanges();
  }
}