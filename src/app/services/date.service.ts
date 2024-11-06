import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class DateService {

  constructor() { }

  detailDate(dateStr: string) {
    let items = dateStr.split('/');
    let year = parseInt(items[0]);
    let month = this.numToMonth(parseInt(items[1]));
    let day = parseInt(items[2]);
    return { "year": year, "month": month, "day": day };
  };

  numToMonth(num: number) {
    if (num === 1)
        return "فروردين";
    else if (num === 2)
        return "ارديبهشت";
    else if (num === 3)
        return "خرداد";
    else if (num === 4)
        return "تير";
    else if (num === 5)
        return "مرداد";
    else if (num === 6)
        return "شهريور";
    else if (num === 7)
        return "مهر";
    else if (num === 8)
        return "آبان";
    else if (num === 9)
        return "آذر";
    else if (num === 10)
        return "دی";
    else if (num === 11)
        return "بهمن";
    else if (num === 12)
        return "اسفند";

    return "";
  };

  adornTime(inseconds: number) {
    let tseconds: number = inseconds;
    let hours: number = ~~(tseconds / 3600);
    let minutes: number = ~~((tseconds - (3600 * hours)) / 60);
    let seconds: number = Math.round(tseconds - (3600 * hours) - (60 * minutes));
    let ret: string = "";
    if (hours > 0) ret += hours + " ساعت ";
    if (minutes > 0) {
        if (ret != "") ret += " و ";
        ret += minutes + " دقيقه ";
    }
    if (seconds > 0) {
        if (ret != "") ret += " و ";
        ret += seconds + " ثانيه ";
    }
    return ret;
  };
}