import { CommonModule } from '@angular/common';
import { Component, forwardRef, Input } from '@angular/core';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'education-select',
  imports: [
    FormsModule, 
    CommonModule
  ],
  template: `
    <select class="form-select" [required]="required" [name]="name" [(ngModel)]="value" (ngModelChange)="onChange($event)">
      <option *ngFor="let option of educationOptions" [value]="option">
        {{ option }}
      </option>
    </select>
  `,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => EducationSelectComponent),
      multi: true
    }
  ]
})
export class EducationSelectComponent implements ControlValueAccessor {
  educationOptions = [
    '',
    'پنجم ابتدايی',
    'سيکل',
    'ديپلم',
    'فوق ديپلم',
    'ليسانس',
    'فوق ليسانس',
    'دکترا',
    'فوق دکترا'
  ];

  @Input() required: boolean = false;
  @Input() name!: string;
  value: any = '';
  onChange: any = () => {};
  onTouched: any = () => {};

  ngOnInit() {
    const randomValue = Math.floor(1000 + Math.random() * 9000);
  }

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