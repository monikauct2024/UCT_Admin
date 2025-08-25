import { Component } from '@angular/core'
import {
  allMixedChartOpts,
  lineAreaChartOpts,
  lineColumnMixedChartOpts,
  multipleChartOpts,
} from './data'

import { NgApexchartsModule } from 'ng-apexcharts'

@Component({
    selector: 'mixed',
    imports: [ NgApexchartsModule],
    templateUrl: './mixed.component.html',
    styles: ``
})
export class MixedComponent {
    title = "Mixed Charts"
  subTitle = "Apex"
  lineColumnMixedChart = lineColumnMixedChartOpts
  multipleChart = multipleChartOpts
  lineAreaChart = lineAreaChartOpts
  allMixedChart = allMixedChartOpts
}
