import { Component, inject, type OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { changesidebarsize } from '@/store/layout/layout-action';
import { DashboardComponent } from '@views/dashboard/dashboard.component';

@Component({
  selector: 'icon-view',
  standalone: true,
  imports: [DashboardComponent],
  templateUrl: './icon-view.component.html',
  styles: ``
})
export class IconViewComponent implements OnInit {
  private store = inject(Store)
  ngOnInit(): void {
    this.store.dispatch(changesidebarsize({ size: 'condensed' }))
  }
}