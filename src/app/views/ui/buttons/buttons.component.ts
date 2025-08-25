import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core'
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap'

@Component({
    selector: 'buttons',
    imports: [NgbDropdownModule, ],
    templateUrl: './buttons.component.html',
    styles: ``,
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ButtonsComponent {
     title = "Buttons"
    subTitle = "Base UI"
}
