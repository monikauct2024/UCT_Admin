import { Component } from '@angular/core'

import { NgApexchartsModule } from 'ng-apexcharts'
import {
  basicBoxplotChartOpts,
  horizontalBoxPlotChartOpts,
  scatterBoxplotChartOpts,
} from './data'

@Component({
    selector: 'boxplot',
    imports: [ NgApexchartsModule],
    templateUrl: './boxplot.component.html',
    styles: ``
})
export class BoxplotComponent {
    title = "BoxPlot Charts"
  subTitle = "Apex"
  basicBoxplotChart = basicBoxplotChartOpts
  scatterBoxplotChart = scatterBoxplotChartOpts
  horizontalBoxPlotChart = horizontalBoxPlotChartOpts
}
