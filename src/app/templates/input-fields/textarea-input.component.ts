import { Component, Input, forwardRef } from '@angular/core';
import { FormsModule, ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RestrictInputDirective } from '../../services/directives/restrict.input.directive';

@Component({
  selector: 'textarea-input',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    RestrictInputDirective
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TextareaInputComponent),
      multi: true
    }
  ],
  template: `
    <textarea
      class="form-control"
      [attr.maxlength]="maxlength"
      appRestrictInput="A-Za-z0-9\u0600-\u06FF .,_-"
      [name]="name"
      [value]="_value"
      (input)="onInput($event)"
      (blur)="onTouched()"
      [required]="required"
      [placeholder]="placeholder"
      [disabled]="disabled"
      style="width:100%; height:100%"
    ></textarea>
  `
})
export class TextareaInputComponent implements ControlValueAccessor {

  @Input() name: string = 'name';
  @Input() placeholder: string = '';
  @Input() maxlength: number = 25;
  @Input() required: boolean = false;
  @Input() disabled: boolean = false;

  _value: string = '';

  onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: string): void {
    this._value = value ?? '';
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
    const textarea = event.target as HTMLTextAreaElement;

    textarea.value = textarea.value.replace(/ک/g, 'ك').replace(/ی/g, 'ي');
    this._value = textarea.value;
    this.onChange(this._value);
  }
}