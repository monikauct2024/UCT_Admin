import { Component } from '@angular/core'
import { NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap'

@Component({
    selector: 'tooltips',
    imports: [NgbTooltipModule],
    templateUrl: './tooltips.component.html',
    styles: ``
})
export class TooltipsComponent {
     title = "Tooltips"
    subTitle = "Base UI"
}
