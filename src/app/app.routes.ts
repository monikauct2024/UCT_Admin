import { Router, Routes } from '@angular/router';
import { LayoutComponent } from './layouts/layout/layout.component';
import { AuthLayoutComponent } from '@layouts/auth-layout/auth-layout.component';
import { inject } from '@angular/core';
import { AuthenticationService } from '@core/services/auth.service';
import { HorizontalLayoutComponent } from '@layouts/horizontal-layout/horizontal-layout.component';
import { MainLayoutComponent } from '@layouts/main-layout/main-layout.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'index',
        pathMatch: 'full',
    },
    {
        path: '',
        component: LayoutComponent,
        loadChildren: () =>
            import('./views/views.route').then((mod) => mod.VIEWS_ROUTES),
        canActivate: [
            (url: any) => {
                const router = inject(Router)
                const authService = inject(AuthenticationService)
                if (!authService.session) {
                    return router.createUrlTree(['/auth/login'], {
                        queryParams: { returnUrl: url._routerState.url },
                    })
                }
                return true
            },
        ],
    },

    {
        path: '',
        loadChildren: () =>
            import('./views/other-pages/other-page.route').then(
                (mod) => mod.OTHER_ROUTES
            ),
    },
    {
        path: 'auth',
        component: AuthLayoutComponent,
        loadChildren: () =>
            import('./views/auth/auth.route').then((mod) => mod.AUTH_ROUTES),
    },
    {
        path: '',
        component: MainLayoutComponent,
        loadChildren: () =>
          import('./views/layout-pages/layout.route').then((mod) => mod.LAYOUT_ROUTES),
      },
    {
        path: '',
        component: AuthLayoutComponent,
        loadChildren: () =>
            import('./views/error-pages/error-pages.route').then(
                (mod) => mod.ERROR_PAGES_ROUTES
            ),
    },
    {
        path: '',
        component: HorizontalLayoutComponent,
        loadChildren: () =>
          import('./views/layout-pages/horizontal/detached.route').then((mod) => mod.HORIZONTAL_ROUTE),
      },
];
