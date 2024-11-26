import { Directive, ElementRef, HostListener, forwardRef, Renderer2, Input } from "@angular/core";
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from "@angular/forms";

@Directive({
  selector: "[restrict-input]",
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => RestrictInputDirective),
      multi: true
    }
  ]
})
export class RestrictInputDirective implements ControlValueAccessor {
  @Input() enableValidation = true;

  constructor(public elementRef: ElementRef, private renderer2: Renderer2) {}

  @Input("restrict-input")
  set setType(type: any) {
    if (this.patterns[type as keyof typeof this.patterns]) {
      const ptrn = this.patterns[type as keyof typeof this.patterns];
      this.pattern = new RegExp(ptrn);
    }
  }

  pattern: { test: any } = {
    test: (value: any) => false
  };

  patterns = {
    numberOnly: "^[0-9]+$",
    letterOnly: "[A-z]*",
    emailField: "^[\w\.-]+@[a-zA-Z\d\.-]+\.[a-zA-Z]{2,}$",
    smallLetter: "[a-z]*",
    capitalLetter: "[A-Z]*",
    latinOnly:"^[A-z0-9]",
    codeOnly:"^[A-z0-9_]"
  };

  _preValue: any = "";

  public onChange = (_: any) => {};
  public onTouch = () => {};

  @HostListener("input", ["$event"])
  public onInput(e: any): void {
    this.writeValue(e.target.value);
  }

  @HostListener("change", ["$event"])
  public onInputChange(e: any): void {
    this.writeValue(e.target.value);
  }

  @HostListener("blur", ["$event"])
  public onBlur(e: Event): void {
    this.onTouch();
  }

  public validateValue(value: string | number) {
    return this.pattern.test(value);
  }

  /** It writes the value in the input */
  public writeValue(value: string | number): void {
    console.log("value", value);

    if (this.enableValidation) {
      if (this.validateValue(value)) {
        console.log("OK");
        this._preValue = value;
      } else {
        console.log("NO");
        value = this._preValue;
      }
    }

    this.onChange(value);
    this.renderer2.setProperty(this.elementRef.nativeElement, "value", value);
  }

  public registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  public registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }
}
