import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core'

import { NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap'

@Component({
    selector: 'solar-icons',
    imports: [NgbTooltipModule],
    templateUrl: './solar-icons.component.html',
    styles: ``,
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SolarIconsComponent {
    title = "Solar Icon"
    subTitle = "Icons"
}
