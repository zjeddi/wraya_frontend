import { Component, forwardRef, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';

@Component({
  selector: 'national-code',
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
      [name]="name"
      [(ngModel)]="value"
      (ngModelChange)="onInputChange($event)"
      (blur)="onBlur()"
    />
  `
})
export class NationalCodeComponent implements ControlValueAccessor {
  @Input() disabled = false;
  @Input() name!: string;
  @Input() required: boolean = false;
  @Input() readonly: boolean = false;
  @Input() showMaskTyped = true;
  @Input() showError = true;

  isValid = true;
  touched = false;
  dirty = false;

  private _value = '';

  onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  ngOnInit() {
    const randomValue = Math.floor(1000 + Math.random() * 9000);
  }

  writeValue(value: any): void {
    this.value = value || '';
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  onInputChange(value: string): void {
    let cleaned = value.replace(/[^0-9]/g, '');
    
    if (cleaned.length > 10) {
      cleaned = cleaned.slice(0, 10);
    }
    
    this.value = cleaned;
    this.onChange(cleaned);
  }

  onBlur(): void {
    this.onTouched();
  }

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
   * ۰۰۱۲۳۴۵۶۷۸ -> 0012345678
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

  validateNumber(value: string): boolean {
    if (!value) {
      return !this.required;
    }

    const normalized = this.normalizeDigits(value);

    return /^d{9}$/.test(normalized);
  }
}