import { Component, inject, type OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { changemode } from '@/store/layout/layout-action';
import { DashboardComponent } from '@views/dashboard/dashboard.component';

@Component({
  selector: 'detached',
  standalone: true,
  imports: [DashboardComponent],
  templateUrl: './detached.component.html',
  styles: ``
})
export class DetachedComponent implements OnInit {
  private store = inject(Store)
  ngOnInit(): void {
    this.store.dispatch(changemode({ mode: 'detached' }))
  }
}
