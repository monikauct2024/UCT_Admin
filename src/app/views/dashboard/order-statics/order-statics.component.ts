import { Component } from '@angular/core';
import { ChartOptions } from '@common/apexchart.model';
import { NgApexchartsModule } from 'ng-apexcharts';

@Component({
  selector: 'app-order-statics',
  imports: [NgApexchartsModule],
  templateUrl: './order-statics.component.html',
  styles: ``
})
export class OrderStaticsComponent {
  orderStatic: Partial<ChartOptions> = {
    chart: {
      height: 277,
      type: 'donut',
    },
    series: [65, 14, 10, 45],
    legend: {
      show: true,
      position: 'bottom',
      horizontalAlign: 'center',
      // verticalAlign: 'middle',
      floating: false,
      fontSize: '14px',
      offsetX: 0,
      offsetY: 7
    },
    labels: ["Direct", "Social", "Marketing", "Affiliates"], // Age groups
    colors: ["#5b69bc","#ff8acc","#10c469","#35b8e0"],
    stroke: {
      show: false
    }
  }
}
