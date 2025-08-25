import type { Route } from '@angular/router'
import { SolarIconsComponent } from './solar-icons/solar-icons.component'
import { RemixComponent } from './remix/remix.component'
import { TablerComponent } from './tabler/tabler.component'

export const ICONS_ROUTES: Route[] = [
  {
    path: 'remix',
    component: RemixComponent,
    data: { title: 'Remix' },
  },
  {
    path: 'solar',
    component: SolarIconsComponent,
    data: { title: 'Solar' },
  },  {
    path: 'tabler',
    component: TablerComponent,
    data: { title: 'Tabler' },
  },
]
