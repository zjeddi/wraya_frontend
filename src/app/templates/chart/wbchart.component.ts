import { Component, Input } from '@angular/core';
import { WbBarChartComponent } from './wb-bar-chart/wb-bar-chart.component';
import { WbBarsChartComponent } from './wb-bars-chart/wb-bars-chart.component';
import { WbDonutChartComponent } from './wb-donut-chart/wb-donut-chart.component';
import { WbLineChartComponent } from './wb-line-chart/wb-line-chart.component';
import { WbBarLinesChartComponent } from "./wb-bar-lines-chart/wb-bar-lines-chart.component";

@Component({
  selector: 'wbchart',
  imports: [
    WbBarChartComponent,
    WbBarsChartComponent,
    WbBarLinesChartComponent,
    WbDonutChartComponent,
    WbLineChartComponent,
],
  templateUrl: './wbchart.component.html',
  styleUrl: './wbchart.component.css'
})
export class WbchartComponent {

  @Input() average = undefined;
  @Input() legend: boolean = false;
  @Input() toolbar: boolean = true;
  @Input() datalabel: boolean = true;
  @Input() containerClass: string = "shadowed-container";
  @Input() type: string = "";
  @Input() data: any;
  @Input() labels: Array<string> = [];
  @Input() seriesTitles: Array<string> = [];
  @Input() height: number = 350; 
  @Input() title: string = "";
  @Input() sameColor: boolean = true;
  @Input() colorIndex: number = 0;
  @Input() colors: string[] = ["#3B82F6"];
  @Input() series : any;
}
