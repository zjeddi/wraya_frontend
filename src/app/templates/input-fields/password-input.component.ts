import { Component, forwardRef, Input, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { ControlValueAccessor } from '@angular/forms';
import { AllowInputDirective } from '../../services/directives/allow-input.directive';

@Component({
  selector: 'password-input',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    AllowInputDirective
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => PasswordInputComponent),
      multi: true,
    }
  ], // <-- Added the provider
  template: `
      <input
        appAllowInput 
        [allowNumber]="true" 
        [allowLetter]="true" 
        allowSpecialCharacter="_"
        autocomplete="off"
        [type]="type"
        maxLength="10"
        class="form-control eobj"
        [class.is-invalid]="showError && !isValid && (touched || dirty)"
        [name]="name"
        [ngModel]="value"
        (ngModelChange)="onValueChange($event)"
        (blur)="onBlur()"
        [disabled]="disabled"
        [required]="required"
        [placeholder]="placeholder"
        title="حداقل يک حرف کوچک، يک حرف بزرگ و يک عدد بايد وجود داشته باشد. کمتر از شش حرف هم نباشد"
        #password="ngModel"
      />
  `
})
export class PasswordInputComponent implements ControlValueAccessor {
  @Input() disabled: boolean = false;
  @Input() required: boolean = false;
  @Input() name!: string;
  @Input() type: string = "password";
  @Input() showError: boolean = true;
  @Input() errorMessage: string = "لطفا گذرواژه صحيحی را وارد نماييد";
  @Input() placeholder: string = "";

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
    this.isValid = this.validatePassword(this._value);
  }

  validatePassword(value: string): boolean {
    if (!value) {
      return !this.required;
    }

    if (value.length < 6 || value.length > 10) {
      return false;
    }

    if (!/\d/.test(value)) {
      return false;
    }

    if (!/[a-z]/.test(value)) {
      return false;
    }

    if (!/[A-Z]/.test(value)) {
      return false;
    }

    if (!/^[a-zA-Z0-9_]+$/.test(value)) {
      return false;
    }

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
      this.isValid = this.validatePassword(this.value);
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