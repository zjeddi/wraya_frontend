import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-food-reserve-page',
  standalone: true,
  imports: [ CommonModule, NgbModule ],
  templateUrl: './food-reserve-page.component.html',
})
export class FoodReservePageComponent {

  control: any;
  activeMealPayment: any;
  purchasedFood: any;
  credit: number = 0;
  thisweek: any;
  nextweek: any;
    
  paymentLink(ttype: string) {
    throw new Error('Method not implemented.');
  }

  submitChanges() {
    throw new Error('Method not implemented.');
  }

  changeReserve(option: number, day: string, fcode: string) {
    let week = this.thisweek;
    if (option === 1) {
        week = this.nextweek;
    }
    for (let i = 0; i < week.length; i++) {
        var d = week[i];
        if (d.date === day) {
            for (let j = 0; j < d.foods.length; j++) {
                var f = d.foods[j];
                if (f.code != fcode) {
                    f.reserved = false;
                }
            }
        }
    }
  }

}
