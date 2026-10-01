import { AuthService } from './../services/auth.service';
import { CommonModule } from '@angular/common';
import { Component, HostListener, inject, OnInit } from '@angular/core';
import { NgbModal, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { PageControl } from '../models/common/page-control.model';
import { UtilService } from '../services/util.service';
import { SessionService } from '../services/session.service';
import { ConstantService } from '../services/constant.service';
import { WebService } from '../services/web.service';
import { FoodTimeType } from '../models/enums/food-time-type';
import { CacheService } from '../services/cache.service';
import { PurchaseListComponent } from './purchase-list/purchase-list.component';
import { TempDataTypes } from '../models/enums/temp-data-types';
import { PaymentEvents } from '../models/enums/payment-events';

@Component({
    selector: 'food-reserve-page',
    imports: [
        CommonModule, 
        NgbModule, 
        FormsModule
    ],
    templateUrl: './food-reserve-page.component.html',
    styleUrl: './food-reserve-page.component.css'
})
export class FoodReservePageComponent implements OnInit{
  private modalService = inject(NgbModal);
  @HostListener("window:storage", ["$event"])
  onStorageChange(event: StorageEvent) {
    console.log("FoodReserve LocalStorage Change");
    if (event.key === PaymentEvents.MEAL_PAYMENT) {
        console.log("FoodReserve MEAL payment detection");
        const amount = event.newValue;
        console.log("FoodReserve MEAL payment : " + amount);
        console.log("FoodReserve LocalStorage value : ");
        console.log(localStorage);
        this.cacheService.deletePaymentAmountData(PaymentEvents.MEAL_PAYMENT);
        console.log("FoodReserve LocalStorage value after deletion : ");
        console.log(localStorage);
        if (amount) {
            this.creditLabelClass += " highlight-label";
            console.log("FoodReserve current credit value : " + this.authService.user.debtcredit.credit);
            this.authService.user.debtcredit.credit += parseInt(amount);
            console.log("FoodReserve new credit value : " + this.authService.user.debtcredit.credit);
            this.sessionService.data.deleteTempData(TempDataTypes.TRANSACTIONS);
            console.log("FoodReserve invalidating transactions cache");
        }
    }
  }
    
  control: PageControl = new PageControl();
  creditLabelClass: string = "credit-label";
  activeMealPayment: boolean = false;
  showCreditPanel: boolean = true;
  menuLogoPath: string = "";
  brkfstweek: Array<any> = [];
  lnchweek: Array<any> = [];
  snckweek: Array<any> = [];
  reserve: any = {};
  schoolFoodPrices = new Map<number, number>();
  changeReserveDayLimit: number = 0;
  originalReserve: any = {};
  purchasedFood: Array<any> = [];
  showbrkfstweek: boolean = false;
  bfastReservation: boolean = false; 
  showlnchweek: boolean = false;
  lunchReservation: boolean = false; 
  showsnckweek: boolean = false;
  snackReservation: boolean = false; 

  constructor(private constantService: ConstantService,
    public authService: AuthService,
    private cacheService: CacheService,
    private utilService: UtilService,
    private sessionService: SessionService,
    private webService: WebService) {}

  async paymentLink(ttype: string) {
    const mdl = await this.utilService.paymentLink(this.sessionService.data.config.finance.terminalInfos, ttype, 0, this.authService.user.ncode);
  }

  async purchaseList() {
    const modalRef = await this.modalService.open(PurchaseListComponent, { size: "lg", scrollable: true });
    modalRef.componentInstance.purchasedFood = this.purchasedFood.reverse();
  }

  changeReserve(option: number, day: string, food: any) {
    if (!food.reserved) {
        let week = this.brkfstweek;
        if (option === 1) week = this.lnchweek;
        else if (option === 2) week = this.snckweek;

        for (let i = 0; i < week.length; i++) {
            let d = week[i];
            if (d.date === day) {
                const farray = (option === 0) ? d.bfoods : ((option === 1) ? d.lfoods : d.sfoods);
                for (let j = 0; j < farray.length; j++) {
                    let f = farray[j];
                    if (f.code != food.code) {
                        f.reserved = false;
                    }
                }
                break;
            }
        }
    }
  }

  updateWeekData(week: any, fttype: FoodTimeType) {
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
        if (fttype === FoodTimeType.BREAKFAST) {
            day.bfoods = [];
        } else if (fttype === FoodTimeType.LUNCH) {
            day.lfoods = [];
        } else {
            day.sfoods = [];
        }
        let foods = [];
        if (fttype === FoodTimeType.BREAKFAST) foods = this.sessionService.data.config.food.foodSetting.daysFoods[dayName].Item1;
        else if (fttype === FoodTimeType.LUNCH) foods = this.sessionService.data.config.food.foodSetting.daysFoods[dayName].Item2;
        else if (fttype === FoodTimeType.SNACK) foods = this.sessionService.data.config.food.foodSetting.daysFoods[dayName].Item3;
        if (foods.length > 0) {
            for (let fi = 0; fi < foods.length; fi++) {
                let fcode = foods[fi];
                let freserved = false;
                if (day.date in rsvdata) {
                    let rfcode = rsvdata[day.date].breakfast;
                    if (fttype === FoodTimeType.LUNCH) rfcode = rsvdata[day.date].lunch;
                    else if (fttype === FoodTimeType.SNACK) rfcode = rsvdata[day.date].snack;
                    freserved = (rfcode.includes(fcode));
                }
                if (fttype === FoodTimeType.BREAKFAST) {
                    day.bfoods.push({
                        code: fcode,
                        id: this.constantService.foods[fcode].id,
                        title: this.constantService.foods[fcode].title,
                        price: this.schoolFoodPrices.get(fcode),
                        reserved: freserved
                    });
                } else if (fttype === FoodTimeType.LUNCH) {
                    day.lfoods.push({
                        code: fcode,
                        id: this.constantService.foods[fcode].id,
                        title: this.constantService.foods[fcode].title,
                        price: this.schoolFoodPrices.get(fcode),
                        reserved: freserved
                    });
                } else if (fttype === FoodTimeType.SNACK) {
                    day.sfoods.push({
                        code: fcode,
                        id: this.constantService.foods[fcode].id,
                        title: this.constantService.foods[fcode].title,
                        price: this.schoolFoodPrices.get(fcode),
                        reserved: freserved
                    });
                }
            }
        } else {
            day.style += "display: none;";
        }
    }
  }

  async ngOnInit() {
    this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true);
    this.control.submitted = false;
    this.control.msg = "";
    this.changeReserveDayLimit = parseInt(this.sessionService.data.config.food.foodSetting.changeReserveDayLimit);
    let tdf = this.sessionService.data.date.today.detailedFormat;
    let week = this.sessionService.data.date.thisWeek;

    if (this.changeReserveDayLimit >= 1) {
        if (tdf.startsWith('چهارشنبه') || tdf.startsWith('پنجشنبه') || tdf.startsWith('جمعه')) {
            week = this.sessionService.data.date.nextWeek;
        }
    }
    this.brkfstweek = week.slice(0, 6);
    this.lnchweek = week.slice(0, 6);
    this.snckweek = week.slice(0, 6);
    this.showCreditPanel = !this.sessionService.data.config.food.foodSetting.reserveWithoutCredit;
    if (this.sessionService.data.config.food.foodSetting.menuLogo) {
        let tp = this.sessionService.data.config.tp;
        this.menuLogoPath = this.sessionService.getStgPath("MenuLogo.webp", "", "");
    }

    let dfoods = this.sessionService.data.config.food.foodSetting.daysFoods;
    this.bfastReservation = this.sessionService.data.config.food.foodSetting.bfastReservation;
    this.snackReservation = this.sessionService.data.config.food.foodSetting.snackReservation;
    this.lunchReservation = this.sessionService.data.config.food.foodSetting.lunchReservation;
    this.showbrkfstweek = (dfoods["شنبه"].Item1.length > 0) || (dfoods["يکشنبه"].Item1.length > 0) || (dfoods["دوشنبه"].Item1.length > 0) || (dfoods["سه شنبه"].Item1.length > 0) || (dfoods["چهارشنبه"].Item1.length > 0);
    this.showlnchweek = (dfoods["شنبه"].Item2.length > 0) || (dfoods["يکشنبه"].Item2.length > 0) || (dfoods["دوشنبه"].Item2.length > 0) || (dfoods["سه شنبه"].Item2.length > 0) || (dfoods["چهارشنبه"].Item2.length > 0);
    this.showsnckweek = (dfoods["شنبه"].Item3.length > 0) || (dfoods["يکشنبه"].Item3.length > 0) || (dfoods["دوشنبه"].Item3.length > 0) || (dfoods["سه شنبه"].Item3.length > 0) || (dfoods["چهارشنبه"].Item3.length > 0);
    this.activeMealPayment = this.sessionService.data.config.finance.terminalInfos.activeMealPayment;

    for (let i = 0; i < this.sessionService.data.config.food.foodSetting.foods.length; i++) {
      let sfood = this.sessionService.data.config.food.foodSetting.foods[i];
      let key = sfood.code;
      let val = sfood.price;
      this.schoolFoodPrices.set(key, val);
    }
    if (this.sessionService.data.food.loaded) {
        this.originalReserve = this.utilService.clone(this.sessionService.data.food.reserve);
        if (this.showbrkfstweek) {
            this.updateWeekData(this.brkfstweek, FoodTimeType.BREAKFAST);
        }
        if (this.showlnchweek) {
            this.updateWeekData(this.lnchweek, FoodTimeType.LUNCH);
        }
        if (this.showsnckweek) {
            this.updateWeekData(this.snckweek, FoodTimeType.SNACK);
        }
        this.purchasedFood = this.sessionService.data.food.purchasedFood;
    } else {
        const response = await this.webService.getFoodReserve();
        if (response.entity) {
            const pdata = response.entity;
            this.originalReserve = this.utilService.clone(pdata.reserve);

            let purchasedFood = pdata.purchasedFood;
            if (purchasedFood.length > 0) {
                for (let i = 0; i < purchasedFood.length; i++) {
                    let pfitems = purchasedFood[i].split(',');
                    let pfdate = pfitems[0].substring(0, 2) + "/" + pfitems[0].substring(2, 4);
                    let pfcode = parseInt(pfitems[2]);
                    let pftitle = this.constantService.foods[pfcode].title;
                    let pfprice = this.schoolFoodPrices.get(pfcode);
                    this.purchasedFood.push({ date: pfdate, title: pftitle, price: pfprice });
                }
            }
            this.sessionService.data.food.purchasedFood = this.utilService.clone(this.purchasedFood);
            this.sessionService.data.food.reserve = this.utilService.clone(this.originalReserve);
            if (this.showbrkfstweek) {
                this.updateWeekData(this.brkfstweek, FoodTimeType.BREAKFAST);
            }
            if (this.showlnchweek) {
                this.updateWeekData(this.lnchweek, FoodTimeType.LUNCH);
            }
            if (this.showsnckweek) {
                this.updateWeekData(this.snckweek, FoodTimeType.SNACK);
            }
            this.sessionService.data.food.loaded = true;
        } else {
            await this.utilService.modalError(response.message, "danger", false);
        }
    }
  }

  async submitChanges() {
    let reserveList: any = {};

    for (let i1 = 0; i1 < this.brkfstweek.length; i1++) {
        let d = this.brkfstweek[i1];
        reserveList[d.date] = {'breakfast': [], 'lunch': [], 'snack': []};
        if (d.bfoods) {
            for (let j1 = 0; j1 < d.bfoods.length; j1++) {
                let f = d.bfoods[j1];
                if (f.reserved) {
                    reserveList[d.date].breakfast.push(f.code);
                    break;
                }
            }
        }
    }
    for (let i2 = 0; i2 < this.lnchweek.length; i2++) {
        let d = this.lnchweek[i2];
        if (d.lfoods) {
            for (let j2 = 0; j2 < d.lfoods.length; j2++) {
                let f = d.lfoods[j2];
                if (f.reserved) {
                    reserveList[d.date].lunch.push(f.code);
                    break;
                }
            }
        }
    }
    for (let i3 = 0; i3 < this.snckweek.length; i3++) {
        let d = this.snckweek[i3];
        if (d.sfoods) {
            for (let j3 = 0; j3 < d.sfoods.length; j3++) {
                let f = d.sfoods[j3];
                if (f.reserved) {
                    reserveList[d.date].snack.push(f.code);
                    break;
                }
            }
        }
    }

    let currentReserveList = JSON.stringify(this.sessionService.data.food.reserve);
    let rsvList = JSON.stringify(reserveList);
    if (rsvList !== currentReserveList) {
        const response = await this.webService.postFoodReserve(rsvList, JSON.stringify(this.sessionService.data.config.food.foodSetting), this.showCreditPanel, this.authService.user.debtcredit.credit);
        if (response.entity) {
            this.sessionService.data.food.reserve = this.utilService.clone(reserveList);
            await this.utilService.modalAlert("تغييرات با موفقيت اعمال شدند", "success", false);
            this.control.submitted = true;
        } else {
          await this.utilService.modalError(response.message, "danger", false);
        }
    } else {
        await this.utilService.modalAlert("تغييرات با موفقيت اعمال شدند", "success", false);
        this.control.submitted = true;
    }
  }
}
