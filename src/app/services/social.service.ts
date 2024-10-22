import { Injectable } from '@angular/core';
import { ConstantService } from './constant.service';

@Injectable({
  providedIn: 'root'
})

export class SocialService {

  constructor(private constsrv: ConstantService) { }

  getTafsirLink(sooreh: number, ayeh: number) {
    return this.constsrv.urls.resourceUri + "/Tools/Quran/" + sooreh + "/" + ayeh + ".mp3";
  };

  getSoroushChannelName(channelLink: string) {
    return channelLink.toLowerCase().replace("www.splus.ir/", "").replace("splus.ir/", "").replace("https://", "").replace("http://", "").replace("@", "");
  };

  getEitaaChannelName(channelLink: string) {
    return channelLink.toLowerCase().replace("www.eitaa.com/", "").replace("eitaa.com/", "").replace("https://", "").replace("http://", "").replace("@", "");
  };

  getBalehChannelName(channelLink: string) {
    return channelLink.replace("www.ble.im/", "").replace("ble.im/", "").replace("www.ble.ir/", "").replace("ble.ir/", "").replace("join/", "").replace("https://", "").replace("http://", "").replace("@", "");
  };

  getGapChannelName(channelLink: string) {
    return channelLink.toLowerCase().replace("www.gap.im/", "").replace("gap.im/", "").replace("https://", "").replace("http://", "").replace("@", "");
  };

  getIgapChannelName(channelLink: string) {
    return channelLink.replace(/www.igap.net/i, "").replace(/profile.igap.net/i, "").replace(/igap.net/i, "").replace("https://", "").replace("http://", "").replace("@", "");
  };

  getRubikaChannelName(channelLink: string) {
    return channelLink.toLowerCase().replace("mychannels.ir/rubika/", "").replace("https://", "").replace("http://", "").replace("@", "");
  };

  getAparatChannelName(channelLink: string) {
    return channelLink.toLowerCase().replace("www.aparat.com/", "").replace("aparat.com/", "").replace("https://", "").replace("http://", "").replace("@", "");
  };

  getTelegramChannelName(channelLink: string) {
    return channelLink.toLowerCase().replace("www.t.me/", "").replace("t.me/", "").replace("www.telegram.me/", "").replace("telegram.me/", "").replace("www.telegram.org/", "").replace("telegram.org/", "").replace("https://", "").replace("http://", "").replace("@", "");
  };

  getInstagramChannelName(channelLink: string) {
    return channelLink.toLowerCase().replace("www.instagram.com/", "").replace("instagram.com/", "").replace("https://", "").replace("http://", "").replace("@", "");
  };
}
