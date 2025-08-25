import { Component } from '@angular/core'

import { bubble3DChartOpts, simpleBubbleChartOpts } from './data'
import { NgApexchartsModule } from 'ng-apexcharts'

@Component({
    selector: 'bubble',
    imports: [ NgApexchartsModule],
    templateUrl: './bubble.component.html',
    styles: ``
})
export class BubbleComponent {
    title = "Bubble Charts"
  subTitle = "Apex"
  simpleBubbleChart = simpleBubbleChartOpts
  bubble3dChart = bubble3DChartOpts
}
