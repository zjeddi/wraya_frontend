import { PaymentEvents } from '../models/enums/payment-events';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CacheService {
  private BOOTSTRAP_KEY = {key: "bootstrap", ttl: 60000};
  private AUTH_KEY = {key: "auth", ttl: 600000};
  private NOTIFICATION_KEY = {key: "notifications", ttl: 2592000000};
  private TUITION_PAYMENT_AMOUNT_KEY = "tuition-payment";
  private TRANSPORT_PAYMENT_AMOUNT_KEY = "transport-payment";
  private MEAL_PAYMENT_AMOUNT_KEY = "meal-payment";
  private BILL_PAYMENT_AMOUNT_KEY = "bill-payment";
  private FORM_PAYMENT_AMOUNT_KEY = "form-payment";
  private REGISTER_PAYMENT_AMOUNT_KEY = "register-payment";

  constructor() {}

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

  setPaymentAmountData(mevent: PaymentEvents, val: any) {
    const key = this.getPaymentEvent(mevent);
    localStorage.setItem(key, val);
  }

  getPaymentAmountData(mevent: PaymentEvents) {
    const key = this.getPaymentEvent(mevent);
    return localStorage.getItem(key);
  }

  deletePaymentAmountData(mevent: PaymentEvents) {
    const key = this.getPaymentEvent(mevent);
    localStorage.removeItem(key);
  }
  
  private getPaymentEvent(mevent: PaymentEvents): string {
    let key = "";
    if (mevent === PaymentEvents.TUITION_PAYMENT) {
      key = this.TUITION_PAYMENT_AMOUNT_KEY;
    } else if (mevent === PaymentEvents.MEAL_PAYMENT) {
      key = this.MEAL_PAYMENT_AMOUNT_KEY;
    } else if (mevent === PaymentEvents.TRANSPORT_PAYMENT) {
      key = this.TRANSPORT_PAYMENT_AMOUNT_KEY;
    } else if (mevent === PaymentEvents.BILL_PAYMENT) {
      key = this.BILL_PAYMENT_AMOUNT_KEY;
    } else if (mevent === PaymentEvents.FORM_PAYMENT) {
      key = this.FORM_PAYMENT_AMOUNT_KEY;
    } else if (mevent === PaymentEvents.REGISTER_PAYMENT) {
      key = this.REGISTER_PAYMENT_AMOUNT_KEY;
    }
    return key;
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
