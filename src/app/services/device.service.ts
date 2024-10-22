import { Injectable } from '@angular/core';
import { ScreenMode } from '../models/enums/ScreenMode';
import { DeviceType } from '../models/enums/DeviceType';
import { ScreenSize } from '../models/enums/ScreenSize';

@Injectable({
  providedIn: 'root'
})
export class DeviceService {

  screenWidth: number = 0;
  screenHeight: number = 0;
  screenMode: ScreenMode = ScreenMode.EXTRA_SMALL;
  deviceType: DeviceType = DeviceType.MOBILE;

  constructor() { }

  setDimensions() {
    const w: number = window.innerWidth;
    const h: number = window.innerHeight;
    this.screenWidth = w;
    this.screenHeight = h;
    
    if (w <= ScreenSize.EXTRA_SMALL) {
      this.screenMode = ScreenMode.EXTRA_SMALL;
      this.deviceType = DeviceType.MOBILE;
    } else if (w <= ScreenSize.SMALL) {
      this.screenMode = ScreenMode.SMALL;
      this.deviceType = DeviceType.TABLET;
    } else if (w <= ScreenSize.MEDIUM) {
      this.screenMode = ScreenMode.MEDIUM;
      this.deviceType = DeviceType.TABLET;
    } else {
      this.screenMode = ScreenMode.LARGE;
      this.deviceType = DeviceType.DESKTOP;
    }
  }
}
