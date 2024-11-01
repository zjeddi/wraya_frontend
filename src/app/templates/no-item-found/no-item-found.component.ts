import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-no-item-found',
  standalone: true,
  imports: [],
  template: "<h3 class='text-info text-center' style='margin-top:50px'>{{subject}}ی يافت نشد</h3>",
  styles: ``
})
export class NoItemFoundComponent {
@ Input() subject="موضوع";
}
