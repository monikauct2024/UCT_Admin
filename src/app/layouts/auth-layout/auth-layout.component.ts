import {
  Component,
  inject,
  Renderer2,
  type OnDestroy,
  type OnInit,
} from '@angular/core'
import { RouterModule } from '@angular/router'
import { AuthLogoComponent } from "../../components/auth-logo.component";
import { credits, currentYear } from '@common/constants';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [RouterModule, AuthLogoComponent],
  template: `  <div class="auth-bg d-flex min-vh-100">
  <div class="row g-0 justify-content-center w-100 m-xxl-5 px-xxl-4 m-3">
      <div class="col-xxl-3 col-lg-5 col-md-6">
        <app-auth-logo class="mb-2"/>
        <p class="fw-semibold mb-4 text-center text-muted fs-15">Admin Panel Design by Coderthemes</p>

      <div class="card overflow-hidden text-center  p-xxl-4 p-3 mb-0">
      <router-outlet></router-outlet>
    </div>
    <p class="mt-4 text-center mb-0">
  {{currentYear}} © Adminto - By <span
    class="fw-bold text-decoration-underline text-uppercase text-reset fs-12">{{credits.name}}</span>
</p>
    </div>
  </div>
  </div>
  `,
  styles: ``,
})
export class AuthLayoutComponent implements OnInit, OnDestroy {
  currentYear = currentYear
  credits = credits
  private renderer = inject(Renderer2)

  ngOnInit(): void {
    this.renderer.addClass(document.body, 'h-100')
  }

  ngOnDestroy(): void {
    this.renderer.removeClass(document.body, 'h-100')
  }
}
