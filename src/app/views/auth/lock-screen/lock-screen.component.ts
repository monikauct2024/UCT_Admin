import { Component } from '@angular/core'
import { RouterLink } from '@angular/router'
import { credits, currentYear } from '@common/constants'
// import { ThirdPartyLoginComponent } from "../../../components/third-party-login.components";
import { AuthLogoComponent } from '../../../components/auth-logo.component'

@Component({
  selector: 'lock-screen',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './lock-screen.component.html',
  styles: ``,
})
export class LockScreenComponent {
  currentYear = currentYear
  credits = credits
}
