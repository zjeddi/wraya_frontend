import { Component, Input, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { NgxAnimatedCounterModule } from '@bugsplat/ngx-animated-counter';
import { IconsModule } from '../icons/icons.module'

export interface SchoolCounters {
  yexperience?: number;
  student?: number;
  alumni?: number;
  staff?: number;
  tizhooshan?: number;
  olympiad?: number;
  olympiadgold?: number;
  olympiadsilver?: number;
  conquereonedigit?: number;
  conqueretwodigit?: number;
  conquerethreedigit?: number;
  university?: number;
  publicuniversity?: number;
  privateuniversity?: number;
  kharazmi?: number;
  qurancompetition?: number;
  mehrchallenge?: number;
  researchcompetition?: number;
  culturecompetition?: number;
  sportcompetition?: number;
  area?: number;
}

interface CounterParams {
  start: number;
  end: number;
  interval: number;
  increment: number;
}

/*
 * Every stat animates over roughly the same total duration, regardless
 * of how big the number is: large totals take bigger steps (increment)
 * instead of taking longer to finish (interval).
 *
 * Previously only student/alumni/university/publicuniversity/
 * privateuniversity/area scaled their step size for large values — the
 * rest (staff, tizhooshan, olympiad*, conquere*digit, kharazmi,
 * qurancompetition, mehrchallenge, researchcompetition,
 * culturecompetition, sportcompetition) always counted up by 1 per
 * tick, so e.g. staff = 50000 would take 50+ seconds to finish. And
 * yexperience targeted half the total duration of everything else.
 * This single formula, applied uniformly, removes both inconsistencies.
 */
const ANIMATION_DURATION_MS = 2500;
const MIN_INTERVAL_MS = 16; // ~60fps: smooth, but still perceptible as "counting"

const COUNTER_KEYS: (keyof SchoolCounters)[] = [
  'yexperience', 'student', 'alumni', 'staff', 'tizhooshan',
  'olympiad', 'olympiadgold', 'olympiadsilver',
  'conquereonedigit', 'conqueretwodigit', 'conquerethreedigit',
  'university', 'publicuniversity', 'privateuniversity',
  'kharazmi', 'qurancompetition', 'mehrchallenge',
  'researchcompetition', 'culturecompetition', 'sportcompetition',
  'area',
];

function buildCounterParams(end: number | undefined): CounterParams {
  const target = Number(end) || 0;
  if (target <= 1) {
    return { start: 1, end: target, interval: MIN_INTERVAL_MS, increment: 1 };
  }
  const steps = Math.max(1, Math.round(ANIMATION_DURATION_MS / MIN_INTERVAL_MS));
  const increment = Math.max(1, Math.round(target / steps));
  const interval = Math.max(MIN_INTERVAL_MS, Math.round(ANIMATION_DURATION_MS / (target / increment)));
  return { start: 1, end: target, interval, increment };
}

@Component({
  selector: 'app-school-counter',
  imports: [
    NgxAnimatedCounterModule,
    IconsModule
  ],
  templateUrl: './school-counter.component.html',
  styleUrl: './school-counter.component.css'
})
export class SchoolCounterComponent implements OnInit, OnChanges {
  @Input() counters: SchoolCounters = {};

  // Populated with safe defaults immediately (not {}), so
  // `counterParams.student` etc. is never undefined on first render —
  // ngx-animated-counter has no null-check of its own around `params`.
  counterParams: Record<keyof SchoolCounters, CounterParams> = this.buildAllParams();

  ngOnInit(): void {
    this.counterParams = this.buildAllParams();
  }

  ngOnChanges(changes: SimpleChanges): void {
    // ngOnChanges only fires for inputs set via a template binding
    // ([counters]="..."). ngOnInit above is the fallback for any other
    // way `counters` might end up assigned on this component.
    if (changes['counters']) {
      this.counterParams = this.buildAllParams();
    }
  }

  private buildAllParams(): Record<keyof SchoolCounters, CounterParams> {
    const params = {} as Record<keyof SchoolCounters, CounterParams>;
    for (const key of COUNTER_KEYS) {
      params[key] = buildCounterParams(this.counters?.[key]);
    }
    return params;
  }
}