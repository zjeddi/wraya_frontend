export const FIELD_SEPARATOR = '^!$*#';

/** JS-style isNaN (coerces strings), like the AngularJS code used it. */
export function isNaNLoose(v: unknown): boolean {
  return isNaN(v as number);
}

/** RUtilProvider.jsonParse: raw tabs are not valid inside JSON strings. */
export function jsonParseTabs<T>(data: string): T {
  return JSON.parse(data.replace(/\t/g, '\\t')) as T;
}

/** RUtilProvider.decode_b64 + decode_utf8 */
export function decodeBase64Utf8(input: string): string {
  const clean = input.replace(/[^A-Za-z0-9+/=]/g, '');
  const bin = atob(clean);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder('utf-8').decode(bytes);
}

export function getPrincipalTitle(code: string | number): string {
  switch (String(code)) {
    case '0': return 'غيبت';
    case '1': return 'تاخير';
    case '2': return 'بی نظمی در کلاس';
    case '3': return 'اخراج از کلاس';
    case '4': return 'تشويق انضباطی';
    case '5': return 'ديگر موارد انضباطی عام';
    case '6': return 'ديگر موارد انضباطی خاص';
    case '10': return 'غيبت از کلاس';
    case '11': return 'تاخير در ورود به کلاس ';
    default: return '';
  }
}

/** RUtilProvider.decodeGrade (the `decodeGrade` filter). */
export function decodeGrade(grade: unknown, drtitles: string[] = []): string | number {
  if (isNaNLoose(grade)) return '';
  const fgrade = parseFloat(String(grade));
  if (Number.isNaN(fgrade)) return '';
  if (fgrade === -1) return 'غايب';
  if (fgrade > 100 && fgrade < 105) {
    switch (Math.round(fgrade)) {
      case 101: return 'A';
      case 102: return 'B';
      case 103: return 'C';
      default: return 'D';
    }
  }
  if (fgrade > 200) {
    return drtitles[(parseInt(String(grade), 10) % 200) - 1] ?? '';
  }
  return Math.trunc(fgrade * 100) / 100;
}