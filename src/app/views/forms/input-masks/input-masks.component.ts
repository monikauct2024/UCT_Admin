import { Component } from '@angular/core'
import { NgxMaskDirective,  provideNgxMask } from 'ngx-mask'

@Component({
  selector: 'input-masks',
  standalone: true,
  imports: [NgxMaskDirective],
  templateUrl: './input-masks.component.html',
  providers: [provideNgxMask()],
  styles: ``,
})
export class InputMasksComponent {
  title = "Mask"

}
