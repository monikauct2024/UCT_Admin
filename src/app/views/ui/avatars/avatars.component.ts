import { Component } from '@angular/core'

import { NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap'

@Component({
    selector: 'avatars',
    imports: [ NgbTooltipModule],
    templateUrl: './avatars.component.html',
    styles: ``
})
export class AvatarsComponent {
       title="Avtars"
  subTitle="Base UI"
}
