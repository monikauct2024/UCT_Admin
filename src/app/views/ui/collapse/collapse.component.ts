import { Component } from '@angular/core'

import { NgbCollapseModule } from '@ng-bootstrap/ng-bootstrap'

@Component({
    selector: 'collapse',
    imports: [ NgbCollapseModule],
    templateUrl: './collapse.component.html',
    styles: ``
})
export class CollapseComponent {
   title = "Collapse"
    subTitle = "Base UI"
  isCollapsed = true
  isHorizontal = true
  isFirstToggle = true
  isSecondToggle = true
}
