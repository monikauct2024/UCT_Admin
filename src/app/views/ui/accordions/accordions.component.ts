import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core'

import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap'

@Component({
  selector: 'accordions',
  imports: [NgbAccordionModule],
  templateUrl: './accordions.component.html',
  styles: ``,
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AccordionsComponent {
  title = "Accordions"
  accordionData = ['first', 'second', 'third']
}
