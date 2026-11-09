import { Injectable, inject } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ApexAxisChartSeries } from 'ng-apexcharts';
import {
  ChartVm,
  DescReport,
  DescVm,
  KarbargReport,
  KarbargVm,
  ReportData,
  ReportItemNode,
  ReportKind,
  ReportOptions,
  ReportPayload,
  ReportVm,
  StandardReport,
  StandardVm,
} from './report.models';
import { decodeBase64Utf8, getPrincipalTitle, isNaNLoose, jsonParseTabs } from './report.utils';
import { SessionService } from '../../services/session.service';
import { DeviceService } from '../../services/device.service';
import { ConstantService } from '../../services/constant.service';

const COLOR = {
  success: '#57a678',
  info: '#5765fe',
  danger: '#fc7373',
  warning: '#ffad65',
  neutral: '#8a8f90',
};

/** Parses the <Item> node sent by the server (what stnode.SelectSingleNode(...).InnerText used to read). */
function parseItem(xml: string): ReportItemNode {
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  if (doc.getElementsByTagName('parsererror').length > 0) {
    throw new Error('Report XML is not valid.');
  }
  const root = doc.documentElement;
  const text = (tag: string) =>
    Array.from(root.children).find((e) => e.localName === tag)?.textContent ?? '';
  return { img: text('img'), name: text('name'), family: text('family'), htm: text('htm') };
}

function numOrNull(v: unknown): number | null {
  return typeof v === 'number' && !Number.isNaN(v) ? v : null;
}

/** Port of ReportController from Report_V1_2.js (+ the ApexCharts mapping). */
function buildStandard(raw: string, opt: ReportOptions): StandardVm {
  const r = jsonParseTabs<ReportData<StandardReport>>(raw).report;
  const reeval = { op: opt.reevalOp, from: opt.reevalFrom, to: opt.reevalTo };

  const labels: string[] = [];
  const minData: (number | null)[] = [];
  const avgData: (number | null)[] = [];
  const maxData: (number | null)[] = [];
  const gradeData: (number | null)[] = [];
  const gradeColors: string[] = [];

  r.showgradefrom = false;
  r.showqourum = false;
  r.showcomment = false;
  r.warning = '';

  for (const g of r.grades) {
    if (g.isavg) g.lunit = '-';
    g.comment = (g.comment ?? '').trim();
    if (g.comment !== '') r.showcomment = true;
    if (g.qourum != '') r.showqourum = true;
    if (g.gradefrom != 20) r.showgradefrom = true;
    if (g.gradefrom == 104) g.gradefrom = 101;

    g.gradestr = g.grade;
    if (Number(g.gradefrom) <= 100) {
      if (g.isavg && !r.showavg) continue;

      if (r.factor2) {
        const v = parseFloat(String(g.grade)) * 2;
        g.gradestr = (Math.trunc(v * 100) / 100).toString();
      }

      if (!isNaNLoose(g.min)) g.min = parseFloat(String(g.min));
      if (!isNaNLoose(g.avg)) g.avg = parseFloat(String(g.avg));
      if (!isNaNLoose(g.max)) g.max = parseFloat(String(g.max));

      // re-evaluation rule
      if (!isNaNLoose(g.gradestr) && !g.isavg && reeval.from !== '' && reeval.to !== '') {
        const gv = parseFloat(String(g.gradestr));
        const fv = parseFloat(reeval.from);
        if (reeval.op === '0' && gv === fv) g.gradestr = reeval.to;
        else if (reeval.op === '-1' && gv < fv) g.gradestr = reeval.to;
        else if (reeval.op === '1' && gv > fv) g.gradestr = reeval.to;
      }

      // chart point
      const graphgrade = isNaNLoose(g.grade) || g.grade == -1 ? null : parseFloat(String(g.grade));
      let color = COLOR.warning;
      if (graphgrade === g.max) color = COLOR.success;
      else if (graphgrade === g.min) color = COLOR.danger;
      else if ((graphgrade ?? 0) >= Number(g.avg)) color = COLOR.info;

      if (!isNaNLoose(g.min) || !isNaNLoose(g.avg) || !isNaNLoose(g.max)) {
        labels.push(g.lname);
        if (r.showmin) minData.push(numOrNull(g.min));
        if (r.showavg) avgData.push(numOrNull(g.avg));
        if (r.showmax) maxData.push(numOrNull(g.max));
        gradeData.push(graphgrade);
        gradeColors.push(color);
      }
    }
  }

  r.showgradefrom = r.showgradefrom && r.gradeop === 'AVG';
  if (r.showqourum && Number(r.lessthanqourums) > Number(r.qourumlimit)) {
    r.warning = `اخطــار : شما در ${r.lessthanqourums} درس، نمره کمتر از حد نصاب داريد.`;
  }

  // ---- ApexCharts: min/avg/max as lines, the student's grade as columns ----
  const series: ApexAxisChartSeries = [];
  const colors: ChartVm['colors'] = [];
  const widths: number[] = [];
  if (r.showmin) {
    series.push({ name: 'کمترين در کلاس', type: 'line', data: minData });
    colors.push(COLOR.danger);
    widths.push(2);
  }
  if (r.showavg) {
    series.push({ name: 'ميانگين در کلاس', type: 'line', data: avgData });
    colors.push(COLOR.neutral);
    widths.push(2);
  }
  if (r.showmax) {
    series.push({ name: 'بيشترين در کلاس', type: 'line', data: maxData });
    colors.push(COLOR.success);
    widths.push(2);
  }
  series.push({ name: r.gradetitle, type: 'column', data: gradeData });
  // per-bar colour (green = max, red = min, blue >= avg, orange otherwise)
  colors.push(({ dataPointIndex }: { dataPointIndex: number }) => gradeColors[dataPointIndex] ?? COLOR.info);
  widths.push(0);

  const chart: ChartVm = {
    labelCount: labels.length,
    series,
    colors,
    chart: { type: 'line', height: 300, toolbar: { show: false }, fontFamily: 'inherit' },
    stroke: { width: widths, curve: 'straight' },
    markers: { size: widths.map((w) => (w > 0 ? 3 : 0)) },
    plotOptions: { bar: { columnWidth: '40%', borderRadius: 5, borderRadiusApplication: 'end' } },
    xaxis: { categories: labels, labels: { rotate: -45, hideOverlappingLabels: false, style: { colors: '#515e70', fontSize: '11px', fontWeight: 800 } } },
    yaxis: { min: 0 },
    legend: { position: 'top' },
    dataLabels: { enabled: false },
  };

  return { report: r, chart };
}

/** Port of ReportController from ReportKarbarg_V1_0.js */
function buildKarbarg(raw: string, trust: (html: string) => SafeHtml): KarbargVm {
  const r = (JSON.parse(raw) as ReportData<KarbargReport>).report;
  for (const c of r.controvenes ?? []) c.title = getPrincipalTitle(c.type);
  return {
    messages: (r.messages ?? []).map((m) => ({
      sender: m.sender,
      html: trust(decodeBase64Utf8(m.content)),
    })),
    enterances: r.enterances ?? [],
    controvenes: r.controvenes ?? [],
    excercises: r.excercises ?? [],
  };
}

/** Port of ReportController from ReportD_V1_0.js (it only parsed the JSON). */
function buildDesc(raw: string): DescVm {
  const r = (JSON.parse(raw) as ReportData<DescReport>).report;
  return { grades: r.grades ?? [] };
}

/** Values taken from services; passed in so buildReport needs no injection context. */
export interface BuildEnv {
  trust: (html: string) => SafeHtml;
  isApp: boolean;
  screenMode: string;
  themeBaseUri: string;
  stgRoot: string;
}

/** Pure function: payload from the server -> view model for the template. */
export function buildReport(payload: ReportPayload, env: BuildEnv): ReportVm {
  const { options: opt } = payload;
  const { trust } = env;
  const item = parseItem(payload.xml);

  const smart = item.htm.charAt(0) === '{';
  const kind: ReportKind = !smart
    ? 'legacy'
    : opt.rtype === 'Karbarg'
      ? 'karbarg'
      : opt.rdesc
        ? 'desc'
        : 'standard';

  const theme = env.isApp || env.screenMode === 'xs' ? '1' : opt.rtheme;
  const vm: ReportVm = {
    kind,
    smart,
    name: item.name,
    family: item.family,
    img: item.img,
    themeHref: env.themeBaseUri + 'Theme' + theme + '/FStyle.css',
    armSrc: env.stgRoot + '/t/repCardLogo.jpg?id=' + Date.now(),
    ktop: trust(opt.ktop.replace(/\n/g, "<br/>") ?? ''),
    kbtm: trust(opt.kbtm.replace(/\n/g, "<br/>") ?? ''),
  };

  switch (kind) {
    case 'legacy':
      vm.legacyHtml = trust(item.htm);
      break;
    case 'karbarg':
      vm.karbarg = buildKarbarg(item.htm, trust);
      break;
    case 'desc':
      vm.desc = buildDesc(item.htm);
      break;
    case 'standard':
      vm.standard = buildStandard(item.htm, opt);
      break;
  }
  return vm;
}

@Injectable({ providedIn: 'root' })
export class ReportBuilder {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly session = inject(SessionService);
  private readonly device = inject(DeviceService);
  private readonly constants = inject(ConstantService);

  build(payload: ReportPayload): ReportVm {
    return buildReport(payload, {
      trust: (html) => this.sanitizer.bypassSecurityTrustHtml(html),
      isApp: !!this.session.data.app,
      screenMode: this.device.screenMode,
      themeBaseUri: this.constants.urls.reportThemeUri,
      stgRoot: this.session.getStgRoot(),
    });
  }
}
