import { Component } from '@angular/core'

import { NgApexchartsModule } from 'ng-apexcharts'
import {
  basicHeatmapChartOpts,
  HeatmapColorRangeChartOpts,
  HeatmapRangeShadesChartOpts,
  multipleSeriesHeatmapChartOpts,
} from './data'

@Component({
    selector: 'heatmap',
    imports: [NgApexchartsModule, ],
    templateUrl: './heatmap.component.html',
    styles: ``
})
export class HeatmapComponent {
    title = "Heatmap Charts"
  subTitle = "Apex"
  basicHeatmapChart = basicHeatmapChartOpts
  multipleSeriesHeatmapChart = multipleSeriesHeatmapChartOpts
  HeatmapColorRangeChart = HeatmapColorRangeChartOpts
  HeatmapRangeShadesChart = HeatmapRangeShadesChartOpts
}
