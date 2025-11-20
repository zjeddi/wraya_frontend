import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CacheService {

  private BOOTSTRAP_KEY = {key: "bootstrap", ttl: 60000};
  private AUTH_KEY = {key: "auth", ttl: 600000};
  private NOTIFICATION_KEY = {key: "notifications", ttl: 2592000000};
  private PAYMENT_AMOUNT_KEY = "amount";

  constructor() { }

  setBoostrapData(val: any) {
    this.setItem(this.BOOTSTRAP_KEY, val);
  }

  getBoostrapData() {
    return this.getItem(this.BOOTSTRAP_KEY);
  }

  setAuthData(val: any) {
    this.setItem(this.AUTH_KEY, val);
  }

  getAuthData() {
    return this.getItem(this.AUTH_KEY);
  }

  setNotificationData(val: any) {
    this.setItem(this.NOTIFICATION_KEY, val);
  }

  getNotificationData() {
    return this.getItem(this.NOTIFICATION_KEY);
  }

  setPaymentAmountData(val: any) {
    localStorage.setItem(this.PAYMENT_AMOUNT_KEY, val);
  }

  getPaymentAmountData() {
    return localStorage.getItem(this.PAYMENT_AMOUNT_KEY);
  }

  deletePaymentAmountData() {
    localStorage.removeItem(this.PAYMENT_AMOUNT_KEY);
  }

  
  private setItem(key: any, val: any) {
    const now = new Date()
    const item = {"expiry": now.getTime() + key.ttl, "val": val};
    const valStr: string = JSON.stringify(item);
    localStorage.setItem(key.key, valStr);
  }

  private getItem(key: any) {
    const valStr = localStorage.getItem(key.key);
    if (valStr) {
      const item = JSON.parse(valStr);
      const now = new Date();
      if (now.getTime() < item.expiry) {
        return item.val;
      } else {
        localStorage.removeItem(key.key);
      }
    }
    return null;
  }

  private removeItem(key: any) {
    localStorage.removeItem(key.key);
  }
}
