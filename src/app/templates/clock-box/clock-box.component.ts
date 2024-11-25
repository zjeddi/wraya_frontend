import { Component} from '@angular/core';
import { CommonModule } from '@angular/common';
import { merge, Observable, timer } from "rxjs";
import { map, min, shareReplay } from "rxjs/operators";

@Component({ 
  standalone: true,
  selector: 'app-clock-box', 
  templateUrl: './clock-box.component.html', 
  styleUrl: './clock-box.component.css',
  imports: [CommonModule]
})
export class ClockBoxComponent { 
  private time: Observable<Date> = timer(0, 1000)
  .pipe(
    map(tick => new Date()),
    shareReplay(1)
  );
  
  private hours$: Observable<number> = 
    this.time$.pipe(
      map((now: Date) => now.getHours()) 
    );
  

  private minutes$: Observable<number> = this.time$.pipe(
      map((now: Date) => now.getMinutes())
    );


  private seconds$: Observable<number> = this.time$.pipe(
      map( (now: Date) => now.getSeconds())
    );

  get time$() {
    return this.time;
  }

  get hourRotation() {
    return this.time$.pipe(
      map((now: Date) => (now.getHours() * 30) + (now.getMinutes() / 2)) 
    );
  }

  get minuteRotation() {
    return this.minutes$.pipe(
      map(minutes => minutes * 6)
    );
  }

  get secondRotation() {
    return this.seconds$.pipe(
      map(seconds => seconds * 6)
    );
  }}  
