import { Component, Input, OnInit, inject } from '@angular/core';
import { ApexChart, ApexDataLabels, ApexFill, ApexGrid, ApexMarkers, ApexPlotOptions, ApexStroke, ApexTitleSubtitle, ApexXAxis, ChartComponent } from 'ng-apexcharts';
import { ChartService } from '../../../services/chart.service';

@Component({
  selector: 'wb-line-chart',
  imports: [
    ChartComponent
  ],
  templateUrl: './wb-line-chart.component.html',
  styleUrl: './wb-line-chart.component.css'
})
export class WbLineChartComponent implements OnInit {
  chartService = inject(ChartService);

  @Input() toolbar: boolean = true;
  @Input() datalabel: boolean = true;
  @Input() type: string = "";
  @Input() data: any;
  @Input() labels: Array<string> = [];
  @Input() height: number = 350; 
  @Input() title: string = "";
  @Input() colors: string[] = ["#3B82F6"];
  @Input() series : any;

  readonly linePlotOptions: ApexPlotOptions = { line: { } };
  readonly lineStroke: ApexStroke = { curve: 'smooth', width: 3 };
  readonly lineMarkers: ApexMarkers = { size: 5, strokeWidth: 2, hover: { size: 7 } };
  readonly lineGrid: ApexGrid = { borderColor: '#eef2f7', strokeDashArray: 4 };
  readonly lineFill: ApexFill = { type: 'gradient', gradient: { shadeIntensity: 0.2, opacityFrom: 0.35, opacityTo: 0.02, stops: [0, 100] } };
  chart: ApexChart = { 
    type: "line", 
    height: 350, 
    background: 'transparent', 
    fontFamily: 'Zar', 
    toolbar: { show: true }, 
    zoom: { enabled: false }, 
    dropShadow: { enabled: true, top: 2, left: 1, blur: 6, opacity: 0.18 }
  };
  chartDataLabels: ApexDataLabels =  { ...this.chartService.chartDataLabels };
  chartTitle: ApexTitleSubtitle = { ...this.chartService.chartTitle };
  xaxis: ApexXAxis = { ...this.chartService.xaxis };

  ngOnInit() {
    this.chartDataLabels.enabled = this.datalabel;
    this.chart.toolbar!.show = this.toolbar;
    this.xaxis.categories = Array.from(this.labels);
    this.chartTitle.text = this.title;
    this.chart.dropShadow!.enabled = false;
    this.chart.toolbar!.show = false;
    this.series= [ { data: Array.from(this.data) } ];
    if (this.type === "area") {
      this.chart.type = "area";
    }
    this.chart.height = this.height;
  }
}
