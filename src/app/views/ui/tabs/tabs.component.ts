import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core'

import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap'

@Component({
    selector: 'tabs',
    imports: [ NgbNavModule],
    templateUrl: './tabs.component.html',
    styles: ``,
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class TabsComponent {
     title = "Tabs"
    subTitle = "Base UI"
}

