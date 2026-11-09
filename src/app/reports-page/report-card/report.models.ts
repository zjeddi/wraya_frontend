import { SafeHtml } from '@angular/platform-browser';
import {
  ApexAxisChartSeries,
  ApexChart,
  ApexDataLabels,
  ApexLegend,
  ApexMarkers,
  ApexPlotOptions,
  ApexStroke,
  ApexXAxis,
  ApexYAxis,
} from 'ng-apexcharts';

/** JSON from the server is loose: numbers often arrive as strings. */
export type Num = number | string;

// ---------------------------------------------------------------------------
// What the backend sends (replaces the big string built with StringBuilder)
// ---------------------------------------------------------------------------

/** The C# locals: rtype, rdesc, rtheme, showArm, ... */
export interface ReportOptions {
  rtype: string; // "Karbarg" or anything else
  rdesc: boolean;
  rtheme: string;
  showArm: boolean;
  showPic: boolean;
  ktop: string; // HTML
  kbtm: string; // HTML
  reevalOp: string;
  reevalFrom: string;
  reevalTo: string;
  justComment: string; // "1" or ""
  /** Titles for grade codes > 200, joined with "^!$*#" (the old global `drtitles`). */
  drtitles?: Array<string>;
}

/** utoken / context / GlobalSetting values used by the C# code. */
export interface ReportContext {
  scode: string;
  ssemester: string;
  sclass: string;
  stgUrl: string; // GlobalSetting.STG_URL
  stgDir: string; // context.stgDir
  staticResourcePath: string; // GlobalSetting.STATIC_RESOURCE_PATH
  mobileApp: string; // context.MobileApp
  screenMode: string; // context.ScreenMode
}

export interface ReportPayload {
  /** stnode.OuterXml, i.e. the <Item> node: <Item code=".."><img/><name/><family/><htm/></Item> */
  xml: string;
  options: ReportOptions;
  context: ReportContext;
}

export interface ReportItemNode {
  img: string;
  name: string;
  family: string;
  htm: string;
}

// ---------------------------------------------------------------------------
// JSON inside <htm> (smart reports)
// ---------------------------------------------------------------------------

export interface ReportData<T> {
  report: T;
}

export interface StandardGrade {
  lcode: string;
  lname: string;
  lunit: Num;
  grade: Num;
  gradefrom: Num;
  gradestr?: Num; // computed
  qourum: Num;
  min: Num;
  avg: Num;
  max: Num;
  crank: Num;
  srank: Num;
  isavg: boolean;
  comment: string;
  tmpgrades: { val: string }[];
}

export interface StandardReport {
  gradetitle: string;
  gradeop: string;
  factor2: boolean;
  lessthanqourums: Num;
  qourumlimit: Num;
  showunit: boolean;
  showmin: boolean;
  showavg: boolean;
  showmax: boolean;
  showcrank: boolean;
  showsrank: boolean;
  showgraph?: boolean;
  showgradefrom: boolean; // computed
  showqourum: boolean; // computed
  showcomment: boolean; // computed
  warning: string; // computed
  tmpgrades: { val: string }[];
  grades: StandardGrade[];
}

export interface KarbargReport {
  messages: { sender: string; content: string }[]; // content is base64(UTF-8 HTML)
  enterances: { etime: string; ltime: string; late: boolean; absent: boolean }[];
  controvenes: { type: Num; title?: string; ok: boolean; lesson: string; comment: string }[];
  excercises: { lesson: string; comment: string }[];
}

export interface DescGrade {
  lcode: string;
  lname: string;
  comment: string;
  sections: { title: string; grade: Num }[];
}

export interface DescReport {
  grades: DescGrade[];
}

// ---------------------------------------------------------------------------
// View model consumed by the component template
// ---------------------------------------------------------------------------

export type ReportKind = 'legacy' | 'karbarg' | 'desc' | 'standard';

export interface ChartVm {
  labelCount: number;
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  yaxis: ApexYAxis;
  stroke: ApexStroke;
  markers: ApexMarkers;
  colors: (string | ((opts: { dataPointIndex: number }) => string))[];
  plotOptions: ApexPlotOptions;
  legend: ApexLegend;
  dataLabels: ApexDataLabels;
}

export interface StandardVm {
  report: StandardReport;
  chart: ChartVm;
}

export interface KarbargVm {
  messages: { sender: string; html: SafeHtml }[];
  enterances: KarbargReport['enterances'];
  controvenes: KarbargReport['controvenes'];
  excercises: KarbargReport['excercises'];
}

export interface DescVm {
  grades: DescGrade[];
}

export interface ReportVm {
  kind: ReportKind;
  smart: boolean;
  name: string;
  family: string;
  img: string;
  themeHref: string;
  armSrc: string;
  ktop: SafeHtml;
  kbtm: SafeHtml;
  legacyHtml?: SafeHtml;
  standard?: StandardVm;
  karbarg?: KarbargVm;
  desc?: DescVm;
}
