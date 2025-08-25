import { Component } from '@angular/core';
import { ChartOptions } from '@common/apexchart.model';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { NgApexchartsModule } from 'ng-apexcharts';

@Component({
  selector: 'app-total-revenue',
  imports: [NgApexchartsModule,NgbDropdownModule],
  templateUrl: './total-revenue.component.html',
  styles: ``
})
export class TotalRevenueComponent {
totalrevenueChart:Partial<ChartOptions>={
  series: [
    { 
        name: "Total Income", 
        data: [82.0, 85.0, 70.0, 90.0, 75.0, 78.0, 65.0, 50.0, 72.0, 60.0, 80.0, 70.0] 
    },
    { 
        name: "Total Expenses", 
        data: [30.0, 32.0, 40.0, 35.0, 30.0, 36.0, 37.0, 28.0, 34.0, 42.0, 38.0, 30.0] 
    },
],
stroke: {
    width: 3,
    curve: 'straight'
},
chart: {
    height: 299,
    type: 'line',
    zoom: {
        enabled: false
    },
    toolbar: { show: false }
},
dataLabels: {
    enabled: false
},
xaxis: { categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] },
colors: ['#10c469','#35b8e0'],
tooltip: {
    shared: true,
    y: [{
        formatter: function (y) {
            if (typeof y !== "undefined") {
                return "$" + y.toFixed(2) + "k";
            }
            return y;
        },
    },
    {
        formatter: function (y) {
            if (typeof y !== "undefined") {
                return "$" + y.toFixed(2) + "k";
            }
            return y;
        },
    }
    ],
},
}
}
