import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CacheService {

  private BOOTSTRAP_KEY = {key: "bootstrap", ttl: 60000};
  private ALBUM_KEY = {key: "album", ttl: 600000};
  private AUTH_KEY = {key: "auth", ttl: 600000};

  constructor() { }

  setBoostrapData(val: any) {
    this.setItem(this.BOOTSTRAP_KEY, val);
  }

  getBoostrapData() {
    return this.getItem(this.BOOTSTRAP_KEY);
  }

  setAlbumData(val: any) {
    this.setItem(this.ALBUM_KEY, val);
  }

  getAlbumData() {
    return this.getItem(this.ALBUM_KEY);
  }

  setAuthData(val: any) {
    this.setItem(this.AUTH_KEY, val);
  }

  getAuthData() {
    return this.getItem(this.AUTH_KEY);
  }

  private setItem(key: any, val: any) {
    const now = new Date()
    let item = {"expiry": now.getTime() + key.ttl, "val": val};
    let valStr: string = JSON.stringify(item);
    localStorage.setItem(key.key, valStr);
  }

  private getItem(key: any) {
    let valStr = localStorage.getItem(key.key);
    if (valStr) {
      let item = JSON.parse(valStr);
      const now = new Date();
      if (now.getTime() < item.expiry) {
        return item.val;
      } else {
        localStorage.removeItem(key.key);
      }
    }
    return null;
  }
}
