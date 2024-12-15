import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { PageControl } from '../models/common/page-control.model';
import { UtilService } from '../services/util.service';
import { SessionService } from '../services/session.service';
import { ConstantService } from '../services/constant.service';
import { WebService } from '../services/web.service';

@Component({
    selector: 'app-food-reserve-page',
    imports: [CommonModule, NgbModule, FormsModule],
    templateUrl: './food-reserve-page.component.html',
    styleUrl: './food-reserve-page.component.less'
})
export class FoodReservePageComponent implements OnInit{

  control: PageControl = new PageControl();
  activeMealPayment: boolean = false;
  credit: number = 0;
  thisweek: Array<any> = [];
  nextweek: Array<any> = [];
  reserve: any = {};
  schoolFoodPrices = new Map<number, number>();
  changeReserveDayLimit: number = 0;
  originalReserve: any = {};
  purchasedFood: Array<any> = [];

  constructor(private constantService: ConstantService,
    private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService) { }

  paymentLink(ttype: string) {
    throw new Error('Method not implemented.');
  }

  changeReserve(option: number, day: string, food: any) {
    const week = (option === 1) ? this.nextweek : this.thisweek;

    for (let i = 0; i < week.length; i++) {
        let d = week[i];
        if (d.date === day) {
            if (food.reserved) {
                for (let j = 0; j < d.foods.length; j++) {
                    let f = d.foods[j];
                    if (f.code != food.code) {
                        f.reserved = false;
                    }
                }
            }
            break;
        }
    }
  }

  updateWeekData(week: any) {
    let rsvdata = this.originalReserve;
    for (let i = 0; i < week.length; i++) {
        let day = week[i];
        day.style = "";
        day.date1 = day.date.replaceAll("/", "_");
        let dayName = day.detailedFormat.split(" ")[0];
        if (dayName === "سه") {
            dayName = "سه شنبه";
        }
        if (day.holiday) {
            day.style = "background: #dddddd;";
            day.active = false;
        } else {
            let today = this.sessionService.data.date.today.latinDate;
            let date1 = new Date(today);
            let date2 = new Date(day.latinDate);
            let differenceInTime = date2.getTime() - date1.getTime();
            let differenceInDays = Math.round(differenceInTime / (1000 * 3600 * 24));
            day.active = (differenceInDays >= this.changeReserveDayLimit);
        }
        day.foods = [];
        let foods = this.sessionService.data.config.food.foodSetting.daysFoods[dayName];
        if (foods.length > 0) {
            for (let fi = 0; fi < foods.length; fi++) {
                let fcode: number = foods[fi];
                var freserved = false;
                if (day.date in rsvdata) {
                    let rfcode = rsvdata[day.date].split(',')[0];
                    freserved = (rfcode == fcode);
                }
                day.foods.push({
                    code: fcode,
                    id: this.constantService.foods[fcode].id,
                    title: this.constantService.foods[fcode].title,
                    price: this.schoolFoodPrices.get(fcode),
                    reserved: freserved
                });
            }
        } else {
            day.style += "display: none;";
        }
    }
  }

  async ngOnInit() {
    this.sessionService.setPageVisibleColumns(true, false, false, true, false, false, true);
    this.control.submitted = false;
    this.control.msg = "";
    this.thisweek = this.sessionService.data.date.thisWeek.slice(0, 6);
    this.nextweek = this.sessionService.data.date.nextWeek.slice(0, 6);
    this.changeReserveDayLimit = parseInt(this.sessionService.data.config.food.foodSetting.changeReserveDayLimit);
    this.activeMealPayment = this.sessionService.data.config.finance.terminalInfos.activeMealPayment;

    for (let i = 0; i < this.sessionService.data.config.food.foodSetting.foods.length; i++) {
      let sfood = this.sessionService.data.config.food.foodSetting.foods[i];
      let key = sfood.code;
      let val = sfood.price;
      this.schoolFoodPrices.set(key, val);
    }
    if (this.sessionService.data.food.loaded) {
        this.originalReserve = this.utilService.clone(this.sessionService.data.food.reserve);
        this.updateWeekData(this.thisweek);
        this.updateWeekData(this.nextweek);
        this.credit = this.sessionService.data.food.credit;
        this.purchasedFood = this.sessionService.data.food.purchasedFood;
    } else {
        let response = await this.webService.getFoodReserve();
        if (response.entity) {
            let pdata = response.entity;
            this.originalReserve = JSON.parse(pdata.reserveList);
            this.credit = parseInt(pdata.credit);

            let purchasedFood = pdata.purchasedFood.split('^');
            if (purchasedFood.length > 0) {
                for (let i = 1; i < purchasedFood.length; i++) {
                    let pfitems = purchasedFood[i].split(',');
                    let pfdate = pfitems[0].substring(0, 2) + "/" + pfitems[0].substring(2, 4);
                    let pfcode = parseInt(pfitems[1]);
                    let pftitle = this.constantService.foods[pfcode].title;
                    let pfprice = this.schoolFoodPrices.get(pfcode);
                    this.purchasedFood.push({ date: pfdate, title: pftitle, price: pfprice });
                }
            }
            this.sessionService.data.food.purchasedFood = this.purchasedFood;
            this.sessionService.data.food.loaded = true;
            this.sessionService.data.food.reserve = this.utilService.clone(this.originalReserve);
            this.sessionService.data.food.credit = parseInt(pdata.credit);
            this.updateWeekData(this.thisweek);
            this.updateWeekData(this.nextweek);
        } else {
            this.utilService.modalAlert(response.message, "danger", false);
        }
    }
  }

  async submitChanges() {
    let reserveList: any = {};

    let week = this.thisweek;
    for (let i1 = 0; i1 < week.length; i1++) {
        let d = week[i1];
        for (let j1 = 0; j1 < d.foods.length; j1++) {
            let f = d.foods[j1];
            if (f.reserved) {
                reserveList[d.date] = f.code + "," + f.price;
                break;
            }
        }
    }
    week = this.nextweek;
    for (let i2 = 0; i2 < week.length; i2++) {
        let d = week[i2];
        for (let j2 = 0; j2 < d.foods.length; j2++) {
            let f = d.foods[j2];
            if (f.reserved) {
                reserveList[d.date] = f.code + "," + f.price;
                break;
            }
        }
    }

    if (Object.keys(reserveList).length > 0) {
        if (JSON.stringify(reserveList) !== JSON.stringify(this.sessionService.data.food.reserve)) {
            let rsvList = JSON.stringify(reserveList);
            let response = await this.webService.postFoodReserve(rsvList);
            if (response.entity) {
                this.sessionService.data.food.reserve = this.utilService.clone(reserveList);
                this.utilService.modalAlert("تغييرات با موفقيت اعمال شدند", "success", false);
                this.control.submitted = true;
            } else {

            }
        } else {
            this.utilService.modalAlert("تغييرات با موفقيت اعمال شدند", "success", false);
            this.control.submitted = true;
        }
    }
  }
}
