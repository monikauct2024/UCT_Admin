
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core'
import { toSentenceCase } from '@core/helper/change-casing'
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap'


@Component({
    selector: 'dropdowns',
    imports: [NgbDropdownModule, ],
    templateUrl: './dropdowns.component.html',
    styles: ``,
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DropdownsComponent {
   title = "Dropdowns"
    subTitle = "Base UI"
  colorVariants = [
    'primary',
    'secondary',
    'success',
    'info',
    'warning',
    'danger',
  ]
  toSentenceCase = toSentenceCase
}
