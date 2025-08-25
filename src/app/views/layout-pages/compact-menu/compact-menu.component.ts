import { changesidebarsize } from '@/store/layout/layout-action';
import { Component, inject, type OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { DashboardComponent } from '@views/dashboard/dashboard.component';

@Component({
  selector: 'compact-menu',
  standalone: true,
  imports: [DashboardComponent],
  templateUrl: './compact-menu.component.html',
  styles: ``
})
export class CompactMenuComponent implements OnInit {
  private store = inject(Store)
  ngOnInit(): void {
    this.store.dispatch(changesidebarsize({ size: 'compact' }))
  }
}