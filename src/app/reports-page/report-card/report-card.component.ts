import { DOCUMENT } from '@angular/common';
import {
  Component,
  DestroyRef,
  Input,
  NO_ERRORS_SCHEMA,
  ViewEncapsulation,
  computed,
  effect,
  inject,
  input,
} from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { DecodeGradePipe } from './decode-grade.pipe';
import { ReportBuilder } from './report-builder';
import { Num, ReportPayload } from './report.models';
import { SessionService } from '../../services/session.service';

@Component({
  selector: 'report-card',
  standalone: true,
  imports: [
    NgApexchartsModule, 
    DecodeGradePipe
  ],
  // <scode>, <sname>, <ssemester>, <sclass> are custom tags the theme CSS / page expects
  schemas: [NO_ERRORS_SCHEMA],
  // The theme CSS (FStyle.css) and the server HTML are global, so no style encapsulation
  encapsulation: ViewEncapsulation.None,
  templateUrl: './report-card.component.html',
  styleUrl: './report-card.component.css',
})
export class ReportCardComponent {
  @Input() hideDgrades: boolean = false;
  private readonly sessionService = inject(SessionService);
  protected readonly drtitles: Array<string> = this.sessionService.data.config.drtitles;

  readonly payload = input.required<ReportPayload>();
  private readonly builder = inject(ReportBuilder);
  private readonly doc = inject(DOCUMENT);
  private themeLink?: HTMLLinkElement;

  protected readonly opt = computed(() => this.payload().options);

  protected readonly state = computed(() => {
    try {
      return { vm: this.builder.build(this.payload()), error: '' };
    } catch (e) {
      return { vm: null, error: e instanceof Error ? e.message : String(e) };
    }
  });

  constructor() {
    // <link rel=stylesheet href=".../Theme{n}/FStyle.css">
    effect(() => {
      const vm = this.state().vm;
      if (vm) this.setTheme(vm.themeHref);
    });
    inject(DestroyRef).onDestroy(() => this.themeLink?.remove());
  }

  private setTheme(href: string): void {
    if (!this.themeLink) {
      this.themeLink = this.doc.createElement('link');
      this.themeLink.rel = 'stylesheet';
      this.doc.head.appendChild(this.themeLink);
    }
    if (this.themeLink.getAttribute('href') !== href) this.themeLink.href = href;
  }

  /** controvene.type == 0 || 1 || 10 || 11 */
  protected isPresenceType(type: Num): boolean {
    return [0, 1, 10, 11].includes(Number(type));
  }

  protected isPositive(v: Num): boolean {
    return Number(v) > 0;
  }
}
