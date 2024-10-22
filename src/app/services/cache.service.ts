import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CacheService {

  private BOOTSTRAP_KEY: string = "bootstrap";
  private ALBUM_KEY: string = "album";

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

  private setItem(key: string, val: any) {
    let valStr: string = JSON.stringify(val);
    localStorage.setItem(key, valStr);
  }

  private getItem(key: string) {
    let valStr = localStorage.getItem(key);
    if (valStr) {
      return JSON.parse(valStr);
    } else {
      return null;
    }
  }
}
