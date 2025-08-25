import { Component, inject, Renderer2, type OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import type { LayoutState } from '@/store/layout/layout-reducers';
import { changelayout } from '@/store/layout/layout-action';
import { HorizontalLayoutComponent } from '@/app/layout/horizontal-layout/horizontal-layout.component';
import { DashboardComponent } from '@views/dashboard/dashboard.component';

@Component({
  selector: 'horizontal',
  standalone: true,
  imports: [HorizontalLayoutComponent, DashboardComponent],
  templateUrl: './horizontal.component.html',
  styles: ``
})
export class HorizontalComponent implements OnInit {

  private store = inject(Store)
  private render = inject(Renderer2)

  ngOnInit(): void {
    this.store.dispatch(changelayout({ layout: 'horizontal' }))
    this.store.select('layout').subscribe((data: LayoutState) => {
      this.render.setAttribute(
        document.documentElement,
        'data-bs-theme',
        data.LAYOUT_THEME
      )
      this.render.setAttribute(
        document.documentElement,
        'data-layout-mode',
        data.LAYOUT_MODE
      )
      this.render.setAttribute(
        document.documentElement,
        'data-menu-color',
        data.MENU_COLOR
      )
      this.render.setAttribute(
        document.documentElement,
        'data-topbar-color',
        data.TOPBAR_COLOR
      )
      this.render.setAttribute(
        document.documentElement,
        'data-sidenav-size',
        data.MENU_SIZE
      )
    })
    this.render.addClass(document.documentElement, 'menuitem-active')
  }
}
