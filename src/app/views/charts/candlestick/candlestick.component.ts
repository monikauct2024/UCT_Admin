import { Component } from '@angular/core'
import { NgApexchartsModule } from 'ng-apexcharts'
import {
  candlestickLineChartOpts,
  categoryChartChartOpts,
  combobarChart,
  comboChart,
  simpleCandlestickChartOpts,
} from './data'

@Component({
    selector: 'candlestick',
    imports: [NgApexchartsModule, ],
    templateUrl: './candlestick.component.html',
    styles: ``
})
export class CandlestickComponent {
    title = "Candlesticks Charts"
  subTitle = "Apex"
  simpleChart = simpleCandlestickChartOpts
  categoryChartChart = categoryChartChartOpts
  candlestickLineChart = candlestickLineChartOpts
  comboChart = comboChart
  combobarChart = combobarChart
}
