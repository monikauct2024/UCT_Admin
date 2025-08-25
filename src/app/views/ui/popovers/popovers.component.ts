import { Component } from '@angular/core'

import { NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap'

@Component({
    selector: 'popovers',
    imports: [ NgbPopoverModule],
    templateUrl: './popovers.component.html',
    styles: ``
})
export class PopoversComponent {
     title = "Popovers"
    subTitle = "Base UI"
}
