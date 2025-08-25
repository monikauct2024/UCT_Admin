import { Component } from '@angular/core'
import { credits, currentYear } from '@common/constants'
import { RouterLink } from '@angular/router'

@Component({
  selector: 'recover-pass',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './recover-pass.component.html',
  styles: ``,
})
export class RecoverPassComponent {
  currentYear = currentYear
  credits = credits
}
