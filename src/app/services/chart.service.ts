import { Injectable, inject } from '@angular/core';
import { ConstantService } from './constant.service';
import { ApexDataLabels, ApexTitleSubtitle, ApexTooltip, ApexXAxis, ApexYAxis } from 'ng-apexcharts';

@Injectable({
  providedIn: 'root',
})
export class ChartService {
  readonly colors = [
    '#3B82F6', // Blue
    '#10B981', // Emerald
    '#F59E0B', // Amber
    '#F43F5E', // Rose
    '#8B5CF6', // Violet
    '#06B6D4', // Cyan
    '#84CC16', // Lime
    '#F97316', // Orange
    '#EC4899', // Pink
    '#6366F1', // Indigo
    '#14B8A6', // Teal
    '#A855F7', // Purple
    '#EAB308', // Yellow
    '#22C55E', // Green
    '#0EA5E9', // Sky
    '#D946EF', // Fuchsia
    '#65A30D', // Olive
    '#DC2626', // Red
    '#0891B2', // Dark Cyan
    '#7C3AED'  // Deep Violet
  ];
  readonly chartDataLabels: ApexDataLabels = { 
    enabled: true, 
    offsetY: -10, 
    style: { fontSize: '10px', fontWeight: 300 },
    formatter: (value) => parseFloat(value.toString()).toFixed(2).replace(/\.?0+$/, '')
  };
  readonly tooltip: ApexTooltip = { 
    theme: 'light', 
    style: { fontSize: '13px' } };
  readonly xaxis: ApexXAxis = { 
    categories: [] as Array<string>, 
    labels: { style: { colors: '#64748b', fontSize: '12px', fontWeight: 800 } }, 
    axisBorder: { show: false }, 
    axisTicks: { show: false }
  };
  readonly yaxis: ApexYAxis = { 
    labels: { 
      style: { colors: '#64748b', fontSize: '12px' }, 
      formatter: (value) => value.toFixed(2).replace(/\.?0+$/, '')
    }
  };
  readonly chartTitle: ApexTitleSubtitle = { 
    text: "", 
    margin: 5, 
    align: 'center', 
    style: { fontSize: '16px', fontWeight: 600, color: '#1e293b' }
  }; 

  constructor(private constantService: ConstantService) { }

  getDifferentColors(count: number) {
    let ret = [];
    for (let i = 0; i < count; i++) {
      ret.push(this.colors[i % 20]);
    }
    return ret;
  }

  getColumnWidth(items: number) {
    if (items === 1) {
      return "10%"
    } else if (items < 4) {
      return "20%";
    } else if (items < 6) {
      return "30%"
    } else if (items < 10) {
      return "40%";
    } else if (items < 15) {
      return "50%";
    }
    return "75%";
  }
}
