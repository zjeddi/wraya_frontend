import { Component, Input, forwardRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { RestrictInputDirective } from '../../services/directives/restrict.input.directive';

@Component({
  selector: 'title-input',
  standalone: true,
  imports: [
    FormsModule, 
    CommonModule,
    RestrictInputDirective
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TitleInputComponent),
      multi: true
    }
  ],
  template: `
    <input 
      class="form-control" 
      type="text" 
      [attr.maxlength]="maxlength"
      appRestrictInput="A-Za-z0-9\u0600-\u06FF .,_-"
      [name]="name"
      [value]="_value"
      (input)="onInput($event)"
      (blur)="onTouched()"
      [required]="required"
      [placeholder]="placeholder"
      [disabled]="disabled"
    />
  `
})
export class TitleInputComponent implements ControlValueAccessor {
  @Input() name: string = 'name';
  @Input() placeholder: string = '';
  @Input() maxlength: number = 25;
  @Input() required: boolean = false;
  @Input() disabled: boolean = false;

  _value: string = '';

  onChange: (value: any) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: any): void {
    this._value = value || '';
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/ک/g, 'ك').replace(/ی/g, 'ي');
    this._value = input.value;
    this.onChange(this._value);
  }
}