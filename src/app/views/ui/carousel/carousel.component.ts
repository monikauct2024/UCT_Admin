import { Component } from '@angular/core'

import {
  NgbCarouselModule,
  NgbCarouselConfig,
} from '@ng-bootstrap/ng-bootstrap'

@Component({
  selector: 'carousel',
  imports: [NgbCarouselModule],
  templateUrl: './carousel.component.html',
  styles: ``
})
export class CarouselComponent {
  title = "Carousel"
  subTitle = "Base UI"
  constructor(config: NgbCarouselConfig) {
    config.showNavigationArrows = true
    config.showNavigationIndicators = true
  }
}
