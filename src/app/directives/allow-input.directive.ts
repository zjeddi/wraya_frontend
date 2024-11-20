import {
  Directive,
  ElementRef,
  Renderer2,
  HostListener,
  Input
} from "@angular/core";

@Directive({ selector: "[appAllowInput]", standalone: true })
export class AllowInputDirective {
  regexpStr = "";
  constructor(private el: ElementRef, private renderer: Renderer2) { }

  ngAfterViewInit() {
    const textbox = this.el.nativeElement.tagName === 'INPUT'? this.el.nativeElement : this.el.nativeElement.querySelector('input');
    this.renderer.setAttribute(textbox, 'maxlength', this.maxLength);
}


  @Input() maxLength!: string;
  @Input() allowNumber!: boolean;
  @Input() allowLetter!: boolean;
  @Input() allowSmallLetter!: boolean;
  @Input() allowCapitalLetter!: boolean;
  @Input() allowSpecialCharacter!: string;
  @Input() toUpperCase!: boolean;
  @Input() validPersian!: boolean;

  @Input() itemMaxLength!: number;
  @Input() separator!: string;

  @HostListener("keypress", ["$event"]) onKeypress(e: KeyboardEvent) {
    let target = e.target as HTMLInputElement;
    let value = target.value;
    if (this.allowNumber) {
      this.regexpStr += "[0-9]*";
    }
    if (this.allowLetter) {
      this.regexpStr += "[A-z]*";
    }
    if (this.allowSmallLetter) {
      this.regexpStr += "[a-z]*";
    }
    if (this.allowCapitalLetter) {
      this.regexpStr += "[A-Z]*";
    }
    if (this.allowSpecialCharacter) {
      this.regexpStr += "[" + this.allowSpecialCharacter + "]*";
    }

    if (this.separator) {
      this.regexpStr += "[" + this.separator + "]*";
    }

    if (this.regexpStr !== "" &&
      !new RegExp("^" + this.regexpStr + "$").test(e.key)) {
      e.preventDefault();
    }

  }

  @HostListener("keyup", ["$event"]) onKeyup(e: KeyboardEvent) {
    let target = e.target as HTMLInputElement;
    if (this.toUpperCase) {
      target.value = target.value.toUpperCase();
    } else if (this.validPersian) {
      target.value = target.value.replace(/ک/g, 'ك').replace(/ی/g, 'ي');
    }
  }
}
