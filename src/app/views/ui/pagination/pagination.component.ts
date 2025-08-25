import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core'

import { NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap'

@Component({
    selector: 'pagination',
    imports: [ NgbPaginationModule],
    templateUrl: './pagination.component.html',
    styles: ``,
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class PaginationComponent {
     title = "Paginations"
    subTitle = "Base UI"
}
