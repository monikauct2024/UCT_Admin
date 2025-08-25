import { changesidebarsize } from '@/store/layout/layout-action';
import { Component, inject, type OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { DashboardComponent } from '@views/dashboard/dashboard.component';

@Component({
  selector: 'hover-menu',
  standalone: true,
  imports: [DashboardComponent],
  templateUrl: './hover-menu.component.html',
  styles: ``
})
export class HoverMenuComponent implements OnInit {
  private store = inject(Store)
  ngOnInit(): void {
    this.store.dispatch(changesidebarsize({ size: 'sm-hover' }))
  }

}
