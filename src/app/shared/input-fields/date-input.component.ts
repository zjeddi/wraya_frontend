import { Component, forwardRef, Input, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';

@Component({
  selector: 'date-input',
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
      useExisting: forwardRef(() => DateInputComponent),
      multi: true
    }
  ],
  template: `
      <input
        [showMaskTyped]="showMaskTyped"
        [leadZeroDateTime]="leadZeroDateTime"
        [dropSpecialCharacters]="dropSpecialCharacters"
        mask="0000/M0/d0"
        type="text"
        class="form-control eobj"
        [class.is-invalid]="showError && !isValid && (touched || dirty)"
        [name]="name"
        [ngModel]="value"
        (ngModelChange)="onValueChange($event)"
        (blur)="onBlur()"
        [placeholder]="placeholder"
        [disabled]="disabled"
        [required]="required"
        #date="ngModel"
      />
  `
})
export class DateInputComponent implements ControlValueAccessor {
  @Input() disabled: boolean = false;
  @Input() placeholder: string = 'YYYY/M/D';
  @Input() required: boolean = false;
  @Input() name!: string;
  @Input() showMaskTyped: boolean = true;
  @Input() leadZeroDateTime: boolean = true;
  @Input() dropSpecialCharacters: boolean = false;
  @Input() showError: boolean = true;
  @Input() showValidMessage: boolean = false;
  @Input() errorMessage: string = 'لطفا تاريخ صحيحی را وارد نماييد';

  private _value: string = '';
  isValid: boolean = true;
  touched: boolean = false;
  dirty: boolean = false;
  onChange: any = () => {};
  onTouched: any = () => {};

  constructor(private cdr: ChangeDetectorRef) {}

  get value(): string {
    return this._value;
  }

  set value(val: string) {
    this._value = val || '';
    this.isValid = this.validateDate(this._value);
  }

  validateDate(value: string): boolean {
    if (!value) {
      return !this.required;
    }

    const pattern = /^\d{4}\/\d{1,2}\/\d{1,2}$/;
    if (!pattern.test(value)) {
      return false;
    }

    const parts = value.split('/');
    const year = parseInt(parts[0]);
    const month = parseInt(parts[1]);
    const day = parseInt(parts[2]);

    if (year < 1300 || year > 1500) return false;
    if (month < 1 || month > 12) return false;
    if (day < 1 || day > 31) return false;

    const daysInMonth = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 30];
    if (day > daysInMonth[month - 1]) return false;

    return true;
  }

  onValueChange(value: string): void {
    this.dirty = true;
    this.value = value;
    this.onChange(value);
    this.cdr.detectChanges();
  }

  onBlur(): void {
    this.touched = true;
    this.onTouched();
    if (this.value) {
      this.isValid = this.validateDate(this.value);
    }
  }

  writeValue(value: any): void {
    this.value = value || '';
    this.cdr.detectChanges(); // Force change detection
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    this.cdr.detectChanges();
  }
}