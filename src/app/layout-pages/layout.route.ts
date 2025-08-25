import type { Route } from "@angular/router";
import { DetachedComponent } from "./detached/detached.component";
import { FullViewComponent } from "./full-view/full-view.component";
import { FullscreenComponent } from "./fullscreen/fullscreen.component";
import { HoverMenuComponent } from "./hover-menu/hover-menu.component";
import { CompactMenuComponent } from "./compact-menu/compact-menu.component";
import { IconViewComponent } from "./icon-view/icon-view.component";
import { DarkThemeComponent } from "./dark-theme/dark-theme.component";

export const LAYOUT_ROUTES: Route[] = [
  {
    path: 'detached',
    component: DetachedComponent,
    data: { title: 'Detached' }
  },
  {
    path: 'full-view',
    component: FullViewComponent,
    data: { title: 'Full View' }
  },
  {
    path: 'fullscreen-view',
    component: FullscreenComponent,
    data: { title: 'FullScreen' }
  },
  {
    path: 'hover-menu',
    component: HoverMenuComponent,
    data: { title: 'Hover Menu View' }
  },
  {
    path: 'compact-menu',
    component: CompactMenuComponent,
    data: { title: 'Compact Menu View' }
  },
  {
    path: 'icon-view',
    component: IconViewComponent,
    data: { title: 'Icon View' }
  },
  {
    path: 'dark-theme',
    component: DarkThemeComponent,
    data: { title: 'Dark Theme' }
  },
]