import { Injectable } from '@angular/core';
import { Meta, MetaDefinition, Title } from '@angular/platform-browser';
import { MetaTag } from '../models/bootstrap/meta-tag.model';

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  constructor(private title: Title, private meta: Meta) { }

  private updateTitle(title: string) {
    this.title.setTitle(title);
  }

  private updateTag(key: string, value: string) {
    let meta: MetaDefinition = { "name": key, "content": value};

    this.meta.updateTag(meta);
  }

  updateHeaderTags(title: string, metas: Array<MetaTag>) {
    this.updateTitle(title);
    for (let meta of metas) {
      this.updateTag(meta.name, meta.content);
    }
  }
}
