import { Component } from '@angular/core'

import { NgbScrollSpyModule } from '@ng-bootstrap/ng-bootstrap'

@Component({
    selector: 'scrollspy',
    imports: [NgbScrollSpyModule, ],
    templateUrl: './scrollspy.component.html',
    styles: ``
})
export class ScrollspyComponent {
     title = "Scrollspy"
    subTitle = "Base UI"
}
