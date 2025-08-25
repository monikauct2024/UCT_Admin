import { Component, inject, type OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { changesidebarsize } from '@/store/layout/layout-action';
import { DashboardComponent } from '@views/dashboard/dashboard.component';

@Component({
  selector: 'fullscreen',
  standalone: true,
  imports: [DashboardComponent],
  templateUrl: './fullscreen.component.html',
  styles: ``
})
export class FullscreenComponent implements OnInit {
  private store = inject(Store)
  ngOnInit(): void {
    this.store.dispatch(changesidebarsize({ size: 'fullscreen' }))
  }
}
