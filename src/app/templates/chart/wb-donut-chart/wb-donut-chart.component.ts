import { Component, Input, OnInit, inject } from '@angular/core';
import { ApexChart, ApexDataLabels, ApexPlotOptions, ApexTitleSubtitle, ChartComponent } from 'ng-apexcharts';
import { ChartService } from '../../../services/chart.service';

@Component({
  selector: 'wb-donut-chart',
  imports: [
    ChartComponent
  ],
  templateUrl: './wb-donut-chart.component.html',
  styleUrl: './wb-donut-chart.component.css'
})
export class WbDonutChartComponent implements OnInit {
  chartService = inject(ChartService);

  @Input() toolbar: boolean = true;
  @Input() datalabel: boolean = false;
  @Input() type: string = "";
  @Input() data: Array<any> = [];
  @Input() labels: Array<string> = [];
  @Input() height: number = 350; 
  @Input() title: string = "";
  @Input() colors: string[] = ["#3B82F6"];

  readonly plotOptions: ApexPlotOptions = { 
    pie: { 
      expandOnClick: true, 
      donut: { 
        size: '68%', 
        labels: { 
          show: true, 
          name: { 
            show: true, 
            fontSize: '14px', 
            fontWeight: 500, 
            color: '#64748b'
          }, 
          value: { 
            show: true, 
            fontSize: '24px', 
            fontWeight: 700, 
            color: '#1e293b' 
          }, 
          total: { 
            show: true, 
            label: 'مجموع', 
            fontSize: '14px', 
            fontWeight: 500, 
            color: '#64748b' 
          } 
        } 
      } 
    } 
  }; 
  chartDataLabels: ApexDataLabels =  { ...this.chartService.chartDataLabels };
  chartTitle: ApexTitleSubtitle = { ...this.chartService.chartTitle };
  chart: ApexChart = { 
    type: "pie", 
    height: 350, 
    background: 'transparent', 
    fontFamily: 'Zar', 
    toolbar: { show: true }, 
    zoom: { enabled: false }, 
    dropShadow: { enabled: false, top: 2, left: 1, blur: 6, opacity: 0.18 } 
  };

  ngOnInit() {
    this.chartDataLabels.enabled = this.datalabel;
    this.chart.toolbar!.show = this.toolbar;
    this.chartTitle.text = this.title;
    if (this.type === "donut") {
      this.chart.type = "donut";
    }
    this.chart.height = this.height;
    if (this.colors.length === 1) {
      this.colors = this.chartService.getDifferentColors(this.labels.length);
    }
  }
}
