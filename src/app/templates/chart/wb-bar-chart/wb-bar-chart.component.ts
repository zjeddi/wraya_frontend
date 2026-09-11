import { MathService } from './../../../services/math.service';
import { Component, inject, Input, OnInit } from '@angular/core';
import { ApexChart, ApexDataLabels, ApexPlotOptions, ApexTitleSubtitle, ApexXAxis, ChartComponent } from 'ng-apexcharts';
import { ChartService } from '../../../services/chart.service';
import { ApexLegend } from 'ng-apexcharts';

@Component({
  selector: 'wb-bar-chart',
  imports: [
    ChartComponent
  ],
  templateUrl: './wb-bar-chart.component.html',
  styleUrl: './wb-bar-chart.component.css'
})
export class WbBarChartComponent implements OnInit {
  chartService = inject(ChartService);
  mathService = inject(MathService);

  @Input() average = undefined;
  @Input() legend: boolean = false;
  @Input() avgLine: boolean = false;
  @Input() toolbar: boolean = true;
  @Input() datalabel: boolean = false;
  @Input() data: any;
  @Input() labels: Array<string> = [];
  @Input() height: number = 350; 
  @Input() title: string = "";
  @Input() sameColor: boolean = true;
  @Input() colorIndex: number = 0;
  @Input() colors: string[] = ["#3B82F6"];

  plotOptions: ApexPlotOptions = { 
    bar: { 
      distributed: true, 
      horizontal: false, 
      columnWidth: '40%', 
      borderRadius: 7,
      borderRadiusApplication: 'end', 
      dataLabels: { position: 'top' } 
    }
  };
  annotations = {};
  series: any[] = [];
  chart: ApexChart = { 
    type: "bar", 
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
  clegend: ApexLegend = { show: false };

  ngOnInit() {
    this.chartDataLabels.enabled = this.datalabel;
    this.chart.toolbar!.show = this.toolbar;
    this.xaxis.categories = Array.from(this.labels);
    this.chartTitle.text = this.title;
    this.clegend.show = this.legend;

    this.plotOptions.bar!.columnWidth = this.chartService.getColumnWidth(this.labels.length);
    this.series = [ { title: this.title,  data: Array.from(this.data) } ];
    this.chart.height = this.height;
    if (this.colorIndex > 0) {
      this.colors[0] = this.chartService.colors[this.colorIndex];
    } else if (!this.sameColor && this.colors.length === 1) {
      this.colors = this.chartService.getDifferentColors(this.labels.length);
    }

    this.plotOptions.bar!.distributed = (this.colors.length > 0);

    if (this.avgLine) {
      const avg = this.average ? parseFloat(this.average).toFixed(2).replace(/\.?0+$/, '') : this.mathService.average(this.data).toFixed(2).replace(/\.?0+$/, '');
      this.annotations = {
        yaxis:[
          {
            y:avg,
            borderColor:'#FF0000',
            strokeDashArray:5,
            label:{
              borderColor:'#FF0000',
              style:{
                color:'#fff',
                background:'#FF0000'
              },
              text:`ميانگين:${avg}`
            }
          }
        ]
      };
    }
  }
}
