import { Component } from '@angular/core';
import { statsData } from '../data';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { ChartOptions } from '@common/apexchart.model';
import { NgApexchartsModule } from 'ng-apexcharts';

@Component({
  selector: 'app-stats',
  imports: [NgbDropdownModule,NgApexchartsModule],
  templateUrl: './stats.component.html',
  styles: ``
})
export class StatsComponent {
  statsData = statsData;

  totalChartId:Partial<ChartOptions>={
    series: [65],
    chart: {
        type: 'radialBar',
        height: 81,
        width: 81,
        sparkline: {
            enabled: false
        }
    },
    plotOptions: {
        radialBar: {
            offsetY: 0,
            hollow: {
                margin: 0,
                size: '50%'
            },
            dataLabels: {
                name: {
                    show: false,
                },
                value: {
                    offsetY: 5,
                    fontSize: '14px',
                    fontWeight: "600",
                    formatter: function (val) {
                        return val + 'k'
                    }
                }
            }
        }
    },
    grid: {
        padding: {
            top: -18,
            bottom: -20,
            left: -20,
            right: -20,
        }
    },
    colors: ['#ff5b5b','#F6F7FB'],
  }

  revenueChart:Partial<ChartOptions>={
    series: [75],
    chart: {
        type: 'radialBar',
        height: 81,
        width: 81,
        sparkline: {
            enabled: false
        }
    },
    plotOptions: {
        radialBar: {
            offsetY: 0,
            hollow: {
                margin: 0,
                size: '50%'
            },
            dataLabels: {
                name: {
                    show: false,
                },
                value: {
                    offsetY: 5,
                    fontSize: '14px',
                    fontWeight: "600",
                    formatter: function (val) {
                        return val + 'k'
                    }
                }
            }
        }
    },
    grid: {
        padding: {
            top: -18,
            bottom: -20,
            left: -20,
            right: -20,
        }
    },
    colors: ["#727cf5", "#0acf97", "#fa5c7c", "#ffbc00"],
  }
}
