import { Injectable } from '@angular/core';
import { DomSanitizer, SafeHtml, SafeUrl } from '@angular/platform-browser';

@Injectable({
  providedIn: 'root'
})

export class SecurityService {

  private _keyStr: string = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";

  constructor(private sanitizer: DomSanitizer) { }

  getSafeHtm(htm: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(htm);
  }

  getSafeUrl(url: string): SafeUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  strength(passwd: string) {
    let intScore : number = 0;

    if (passwd.length < 5) intScore += 2;
    else if (passwd.length > 4 && passwd.length < 8) intScore += 4;
    else if (passwd.length > 7 && passwd.length < 16) intScore += 8;

    if (passwd.match(/[a-z]/)) intScore += 3;
    if (passwd.match(/[A-Z]/)) intScore = 5;
    if (passwd.match(/\d+/)) intScore += 4;
    if (passwd.match(/(.*[0-9].*[0-9].*[0-9])/)) intScore += 3;

    if (passwd.match(/.[!,@,#,$,%,^,&,*,?,_,~]/)) intScore += 5;
    if (passwd.match(/(.*[!,@,#,$,%,^,&,*,?,_,~].*[!,@,#,$,%,^,&,*,?,_,~])/)) intScore += 5;
    if (passwd.match(/([a-z].*[A-Z])|([A-Z].*[a-z])/)) intScore += 3;
    if (passwd.match(/([a-zA-Z])/) && passwd.match(/([0-9])/)) intScore += 3;

    if (passwd.match(/([a-zA-Z0-9].*[!,@,#,$,%,^,&,*,?,_,~])|([!,@,#,$,%,^,&,*,?,_,~].*[a-zA-Z0-9])/)) intScore += 2;

    if (intScore < 16) {
        return 0;
    }
    else if (intScore > 15 && intScore < 26) {
        return 1;
    }
    else if (intScore > 25 && intScore < 40) {
        return 2;
    }
    else {
        return 3;
    }
  }

  encode_b64(str: string) {
    let output: string = "";
    let chr1, chr2, chr3, enc1, enc2, enc3, enc4;
    let i = 0;
    str = this.encode_utf8(str);
    while (i < str.length) {
        chr1 = str.charCodeAt(i++);
        chr2 = str.charCodeAt(i++);
        chr3 = str.charCodeAt(i++);
        enc1 = chr1 >> 2;
        enc2 = ((chr1 & 3) << 4) | (chr2 >> 4);
        enc3 = ((chr2 & 15) << 2) | (chr3 >> 6);
        enc4 = chr3 & 63;
        if (isNaN(chr2)) {
            enc3 = enc4 = 64;
        } else if (isNaN(chr3)) {
            enc4 = 64;
        }
        output = output + this._keyStr.charAt(enc1) + this._keyStr.charAt(enc2) + this._keyStr.charAt(enc3) + this._keyStr.charAt(enc4);
    }
    return output;
  }

  decode_b64(str: string) {
    let output: string = "";
    let chr1, chr2, chr3;
    let enc1, enc2, enc3, enc4;
    let i = 0;
    str = str.replace(/[^A-Za-z0-9\+\/\=]/g, "");
    while (i < str.length) {
        enc1 = this._keyStr.indexOf(str.charAt(i++));
        enc2 = this._keyStr.indexOf(str.charAt(i++));
        enc3 = this._keyStr.indexOf(str.charAt(i++));
        enc4 = this._keyStr.indexOf(str.charAt(i++));
        chr1 = (enc1 << 2) | (enc2 >> 4);
        chr2 = ((enc2 & 15) << 4) | (enc3 >> 2);
        chr3 = ((enc3 & 3) << 6) | enc4;
        output = output + String.fromCharCode(chr1);
        if (enc3 !== 64) {
            output = output + String.fromCharCode(chr2);
        }
        if (enc4 !== 64) {
            output = output + String.fromCharCode(chr3);
        }
    }
    output = this.decode_utf8(output);
    return output;
  }

  encode_utf8(str: string) {
    str = str.replace(/\r\n/g, "\n");
    let utftext: string = "";
    for (let n = 0; n < str.length; n++) {
        let c = str.charCodeAt(n);
        if (c < 128) {
            utftext += String.fromCharCode(c);
        }
        else if ((c > 127) && (c < 2048)) {
            utftext += String.fromCharCode((c >> 6) | 192);
            utftext += String.fromCharCode((c & 63) | 128);
        }
        else {
            utftext += String.fromCharCode((c >> 12) | 224);
            utftext += String.fromCharCode(((c >> 6) & 63) | 128);
            utftext += String.fromCharCode((c & 63) | 128);
        }
    }
    return utftext;
}

decode_utf8(utftext: string) {
    let str: string = "";
    let i = 0;
    let c = 0;
    let c1 = 0;
    let c2 = 0;
    let c3 = 0;
    while (i < utftext.length) {
        c = utftext.charCodeAt(i);
        if (c < 128) {
            str += String.fromCharCode(c);
            i++;
        }
        else if ((c > 191) && (c < 224)) {
            c2 = utftext.charCodeAt(i + 1);
            str += String.fromCharCode(((c & 31) << 6) | (c2 & 63));
            i += 2;
        }
        else {
            c2 = utftext.charCodeAt(i + 1);
            c3 = utftext.charCodeAt(i + 2);
            str += String.fromCharCode(((c & 15) << 12) | ((c2 & 63) << 6) | (c3 & 63));
            i += 3;
        }
    }
    return str;
  }

  encrypt(theText: string)
  {
      let output: string = "";
      let temp = new Array();
      let temp2 = new Array();
      let textSize = theText.length;
      for (let i = 0; i < textSize; i++)
      {
          let rnd = Math.round(Math.random() * 54) + 18;
          temp[i] = theText.charCodeAt(i) + rnd;
          temp2[i] = rnd;
      }
      for (let i = 0; i < textSize; i++)
      {
          let F1 = Math.floor(temp[i]/16);
          let F2 = temp[i]%16;
          output += this.getHex(F1);
          output += this.getHex(F2);
  
          F1 = Math.floor(temp2[i]/16);
          F2 = temp2[i]%16;
          output += this.getHex(F1);
          output += this.getHex(F2);
      }
      return output;
  }

  private getHex(val: number)
  {
      if (val==0) return '0';
      if (val==1) return '1';
      if (val==2) return '2';
      if (val==3) return '3';
      if (val==4) return '4';
      if (val==5) return '5';
      if (val==6) return '6';
      if (val==7) return '7';
      if (val==8) return '8';
      if (val==9) return '9';
      if (val==10) return 'A';
      if (val==11) return 'B';
      if (val==12) return 'C';
      if (val==13) return 'D';
      if (val==14) return 'E';
      if (val==15) return 'F';

      return '';
  }

  /*sha256Encrypt(data: string, publicKey: string): string {
    const dataToEncrypt = Buffer.from(data, "utf-8");
    const crypto = require('crypto');

    try {
        const encrypted = crypto.publicEncrypt(
            {
                key: publicKey,
                padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
                oaepHash: "sha256"
            },
            dataToEncrypt
        );

        return encrypted.toString("base64");
    } catch (error: any) {
        console.error("RSA encryption failed:", error.message);
        throw new Error(`Failed to encrypt data with RSA OAEP: ${error.message}`);
    }
  }*/

  async sha256Encrypt(payload: any, publicKeySpkiPem: string): Promise<string> {
    const jsonBytes = new TextEncoder().encode(JSON.stringify(payload));

    const spkiDer = this._pemToArrayBuffer(publicKeySpkiPem);

    const key = await crypto.subtle.importKey(
      'spki',
      spkiDer,
      { name: 'RSA-OAEP', hash: 'SHA-256' },
      false,
      ['encrypt']
    );

    const encrypted = await crypto.subtle.encrypt(
      { name: 'RSA-OAEP' },
      key,
      jsonBytes
    );

    return btoa(String.fromCharCode(...new Uint8Array(encrypted)));
  }

  private _pemToArrayBuffer(pem: string): ArrayBuffer {
    const b64 = pem
      .replace(/-----[^-]+-----/g, '')
      .replace(/\s/g, '');

    const byteStr = atob(b64);
    const bytes = new Uint8Array(byteStr.length);
    for (let i = 0; i < byteStr.length; i++) {
        bytes[i] = byteStr.charCodeAt(i);
    }
    return bytes.buffer;
  }
}
