import { changesidebarsize } from '@/store/layout/layout-action';
import { Component, inject, type OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { DashboardComponent } from '@views/dashboard/dashboard.component';

@Component({
  selector: 'full-view',
  standalone: true,
  imports: [DashboardComponent],
  templateUrl: './full-view.component.html',
  styles: ``
})
export class FullViewComponent implements OnInit {
  private store = inject(Store)
  ngOnInit(): void {
    this.store.dispatch(changesidebarsize({ size: 'full' }))
  }
}
