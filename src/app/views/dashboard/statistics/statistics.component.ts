import { Component } from '@angular/core';
import { ChartOptions } from '@common/apexchart.model';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { NgApexchartsModule } from 'ng-apexcharts';

@Component({
  selector: 'app-statistics',
  imports: [NgbDropdownModule,NgApexchartsModule],
  templateUrl: './statistics.component.html',
  styles: ``
})
export class StatisticsComponent {
  statisticsChart: Partial<ChartOptions> = {
    series: [
      { name: "Open Campaign", type: "bar", data: [89.25, 98.58, 68.74, 108.87, 77.54, 84.03, 51.24] }
    ],
    chart: { height: 301, type: "line", toolbar: { show: false } },
    stroke: {
      width: 0,
      curve: 'smooth'
    },
    plotOptions: {
      bar: {
        columnWidth: "20%",
        barHeight: "70%",
        borderRadius: 5,
      },
    },
    xaxis: { categories: ["2019", "2020", "2021", "2022", "2023", "2024", "2025"] },
    colors:  ["#188ae2"]
  }
}
