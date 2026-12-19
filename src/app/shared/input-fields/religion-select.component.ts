import { Component, forwardRef, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';

@Component({
  selector: 'religion-select',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule
  ],
  template: `
    <select class="form-select" name="religion" [(ngModel)]="value" (ngModelChange)="onChange($event)" [required]="required">
      <option *ngFor="let option of religionOptions" [value]="option">
        {{ option }}
      </option>
    </select>
  `,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ReligionSelectComponent),
      multi: true
    }
  ]
})
export class ReligionSelectComponent implements ControlValueAccessor {
  religionOptions = [
    '',
    'اسلام-تشيع',
    'اسلام-تسنن',
    'مسيحی',
    'کليمی',
    'زرتشتی',
    'ساير'
  ];

  @Input() required: boolean = false;
  value: any = '';
  onChange: any = () => {};
  onTouched: any = () => {};

  writeValue(value: any): void {
    this.value = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
}