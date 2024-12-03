import { Injectable } from '@angular/core';
import { Meta, MetaDefinition, Title } from '@angular/platform-browser';
import { MetaTag } from '../models/bootstrap/meta-tag.model';

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  constructor(private title: Title, private meta: Meta) { }

  public updateTitle(title: string) {
    this.title.setTitle(title);
  }

  public updateTag(key: string, value: string) {
    let meta: MetaDefinition = { "name": key, "content": value};

    this.meta.updateTag(meta);
  }

  public updateIcon(icon: string) {
    try {
      const head = document.getElementsByTagName('head')[0];

      const ico = document.createElement("link");
      ico.rel = "icon";
      ico.type = "image/x-icon";
      ico.href = icon;

      head.appendChild(ico);
    } catch {
    }
  }

  public updatecss(css: string) {
    try {
      let head = document.getElementsByName("head")[0];
      const cssBlock = document.createElement("style");
      cssBlock.innerText = css;
      head.appendChild(cssBlock);
    } catch {
    }
  }
}
