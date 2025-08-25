import { Component } from '@angular/core'
import { RouterLink } from '@angular/router'
import { credits, currency, currentYear } from '@common/constants'

@Component({
  selector: 'register',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './register.component.html',
  styles: ``,
})
export class RegisterComponent {
  currentYear = currentYear
  credits = credits
}
