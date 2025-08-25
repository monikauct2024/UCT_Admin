import { Component } from '@angular/core'

import {
  basicTreemapChartOpts,
  colorTreemapChartOpts,
  distributedTreemapChartOpts,
  multipleTreemapChartOpts,
} from './data'
import { NgApexchartsModule } from 'ng-apexcharts'

@Component({
    selector: 'treemap',
    imports: [ NgApexchartsModule],
    templateUrl: './treemap.component.html',
    styles: ``
})
export class TreemapComponent {
    title = "Treemap Charts"
  subTitle = "Apex"
  basicTreemapChart = basicTreemapChartOpts
  multipleTreemapChart = multipleTreemapChartOpts
  distributedTreemapChart = distributedTreemapChartOpts
  colorTreemapChart = colorTreemapChartOpts
}
