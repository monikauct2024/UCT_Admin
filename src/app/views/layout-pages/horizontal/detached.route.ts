import type { Route } from "@angular/router";
import { HorizontalComponent } from "./horizontal.component";

export const HORIZONTAL_ROUTE: Route[] = [
  {
    path: 'horizontal',
    component: HorizontalComponent,
    data: { title: 'Horizontal' }
  },
]