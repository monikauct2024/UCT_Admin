import { Component } from '@angular/core';
import { countUp, progressData, stat2Data, teamMember, teamMembers, upcomingData } from './data';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { CountUpModule } from 'ngx-countup';
import { ChartOptions } from '@common/apexchart.model';
import { NgApexchartsModule } from 'ng-apexcharts';

@Component({
  selector: 'app-widgets',
  imports: [NgbDropdownModule, CountUpModule,NgApexchartsModule],
  templateUrl: './widgets.component.html',
  styles: ``
})
export class WidgetsComponent {
  title = "Widgets";
  progressData = progressData;
  upcomingData = upcomingData;
  teamMember = teamMember;
  countUp = countUp;
  teamMembers = teamMembers;
  stat2Data = stat2Data


  totalChartId: Partial<ChartOptions> = {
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
    colors: ['#ff5b5b', '#F6F7FB'],
  }

  revenueChart: Partial<ChartOptions> = {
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
    colors: ["#f9c851","#F6F7FB"],
  }
}
