import { Component, forwardRef, Input } from '@angular/core';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RestrictInputDirective } from '../../services/directives/restrict.input.directive';

@Component({
  selector: 'phone-input',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    RestrictInputDirective
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => PhoneInputComponent),
      multi: true
    }
  ],
  template: `
    <input
      class="form-control eobj"
      type="text"
      maxlength="25"
      appRestrictInput="0-9, -]*$"
      [name]="name"
      [(ngModel)]="value"
      (ngModelChange)="onValueChange($event)"
      [required]="required"
      [disabled]="disabled"
    />
  `
})
export class PhoneInputComponent implements ControlValueAccessor {

  @Input() name = 'name';
  @Input() required = false;

  value = '';
  disabled = false;

  private onChange = (value: string) => {};
  private onTouched = () => {};

  writeValue(value: string | null): void {
    this.value = value ?? '';
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.disabled = disabled;
  }

  onValueChange(value: string): void {
    this.value = value;
    this.onChange(value);
    this.onTouched();
  }
}