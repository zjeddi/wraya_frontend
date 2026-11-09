import { Pipe, PipeTransform } from '@angular/core';
import { decodeGrade } from './report.utils';

@Pipe({ name: 'decodeGrade', standalone: true })
export class DecodeGradePipe implements PipeTransform {
  transform(value: unknown, drtitles?: string[]): string | number {
    return decodeGrade(value, drtitles);
  }
}
