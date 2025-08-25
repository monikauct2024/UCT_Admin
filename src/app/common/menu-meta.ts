export type MenuItemType = {
  key: string
  label: string
  isTitle?: boolean
  icon?: string
  url?: string
  badge?: {
    variant: string
    text: string
  }
  parentKey?: string
  isDisabled?: boolean
  collapsed?: boolean
  children?: MenuItemType[]
}

export type SubMenus = {
  item: MenuItemType
  linkClassName?: string
  subMenuClassName?: string
  activeMenuItems?: Array<string>
  toggleMenu?: (item: MenuItemType, status: boolean) => void
  className?: string
}

export const MENU_ITEMS: MenuItemType[] = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    icon: 'ti ti-dashboard',
    url: '/index',
    badge: {
      variant: 'danger',
      text: '9+',
    },
  },
  {
    key: 'chat',
    label: 'Chat',
    icon: 'ti-message',
    url: '/apps/chat',
  }, {
    key: 'calendar',
    label: 'Calendar',
    icon: 'ti-calendar',
    url: '/apps/calendar',
  },
  {
    key: 'users',
    label: 'Users',
    icon: 'ti-user-square-rounded',
    collapsed: true,
    children: [
      {
        key: 'contacts',
        label: 'Contacts',
        url: '/apps/user-contact',
        parentKey: 'users',
      },
      {
        key: 'profile',
        label: 'Profile',
        url: '/apps/user-profile',
        parentKey: 'users',
      }
    ],
  },
  {
    key: 'email',
    label: 'Email',
    icon: 'ti-mailbox',
    url: '/apps/email',
  },
  {
    key: 'file-manager',
    label: 'File Manager',
    icon: 'ti-folders',
    url: '/apps/file-manager',
  },
  {
    key: 'project',
    label: 'Projects',
    icon: 'ti-briefcase',
    url: '/apps/projects',
  },
  {
    key: 'tasks',
    label: 'Tasks',
    icon: 'ti-layout-kanban',
    children: [
      {
        key: 'kanban',
        label: 'Kanban',
        url: '/apps/kanban',
        parentKey: 'tasks',
      },
      {
        key: 'detail',
        label: 'View Detail',
        url: '/apps/task-detail',
        parentKey: 'tasks',
      }
    ],
  },
  {
    key: 'invoice',
    label: 'Invoice',
    icon: 'ti-invoice',
    collapsed: true,
    children: [
      {
        key: 'invoices',
        label: 'Invoice',
        url: '/invoice/invoices',
        parentKey: 'invoice',
      },
      {
        key: 'view-invoice',
        label: 'View Invoice',
        url: '/invoice/view',
        parentKey: 'invoice',
      },
      {
        key: 'create-invoice',
        label: 'Create Invoice',
        url: '/invoice/create',
        parentKey: 'invoice',
      },
    ],
  },
  {
    key: 'custom',
    label: 'CUSTOM',
    isTitle: true,
  },
  {
    key: 'pages',
    label: 'Pages',
    icon: 'ti-package',
    collapsed: true,
    children: [
      {
        key: 'starter-page',
        label: 'Starter Page',
        url: '/pages/starter-page',
        parentKey: 'pages',
      },
      {
        key: 'pricing-one',
        label: 'Pricing',
        url: '/pages/pricing',
        parentKey: 'pages',
      },
      {
        key: 'faq',
        label: 'FAQ',
        url: '/pages/faq',
        parentKey: 'pages',
      },
      {
        key: 'maintenance',
        label: 'Maintenance',
        url: '/maintenance',
        parentKey: 'pages',
      },
      {
        key: 'timeline',
        label: 'Timeline',
        url: '/pages/timeline',
        parentKey: 'pages',
      },
      {
        key: 'coming-soon',
        label: 'Coming Soon',
        url: '/coming-soon',
        parentKey: 'pages',
      }
    ],
  },
  {
    key: 'auth',
    label: 'Authantication',
    icon: 'ti ti-user-shield',
    collapsed: true,
    children: [
      {
        key: 'login',
        label: 'Login',
        url: '/auth/login',
        parentKey: 'auth',
      },
      {
        key: 'register',
        label: 'Register',
        url: '/auth/register',
        parentKey: 'auth',
      },
      {
        key: 'logout',
        label: 'Logout',
        url: '/auth/logout',
        parentKey: 'auth',
      },
      {
        key: 'recover-password',
        label: 'Recover Password',
        url: '/auth/recover-password',
        parentKey: 'auth',
      },
      {
        key: 'create-password',
        label: 'Create Password',
        url: '/auth/create-password',
        parentKey: 'auth',
      },
      {
        key: 'lock-screen',
        label: 'Lock Screen',
        url: '/auth/lock-screen',
        parentKey: 'auth',
      },
      {
        key: 'confirm-mail',
        label: 'Confirm Mail',
        url: '/auth/confirm-mail',
        parentKey: 'auth',
      },
      {
        key: 'login-pin',
        label: 'Login With PIN',
        url: '/auth/pin-login',
        parentKey: 'auth',
      },
    ],
  },
  {
    key: 'errors',
    label: 'Error Pages',
    icon: 'ti ti-exclamation-circle',
    collapsed: true,
    children: [
      {
        key: 'error-401',
        label: '401 Unauthorized',
        url: '/error-401',
        parentKey: 'errors',
      },
      {
        key: 'error-400',
        label: '400 Bad Reques',
        url: '/error-400',
        parentKey: 'errors',
      },
      {
        key: 'error-403',
        label: '403 Forbidden',
        url: '/error-403',
        parentKey: 'errors',
      },
      {
        key: 'error-404',
        label: '404 Not Found',
        url: '/error-404',
        parentKey: 'errors',
      },
      {
        key: 'error-500',
        label: '500 Internal Server',
        url: '/error-500',
        parentKey: 'errors',
      },
      {
        key: 'service-unavailable',
        label: 'Service Unavailable',
        url: '/service-unavailable',
        parentKey: 'errors',
      },
      {
        key: 'error-404-alt',
        label: 'Error 404 Alt',
        url: '/pages/error-404-alt',
        parentKey: 'errors',
      },
    ],
  },
  {
    key: 'widgets',
    label: 'Widgets',
    icon: 'ti ti-layout-dashboard',
    url: '/widget',
  },
  {
    key: 'Components',
    label: 'COMPONENTS',
    isTitle: true,
  },
  {
    key: 'base-ui',
    label: 'Base UI',
    icon: 'ti-aperture',
    collapsed: true,
    children: [
      {
        key: 'base-ui-accordions',
        label: 'Accordions',
        url: '/ui/accordions',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-alerts',
        label: 'Alerts',
        url: '/ui/alerts',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-avatars',
        label: 'Avatars',
        url: '/ui/avatars',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-badges',
        label: 'Badges',
        url: '/ui/badges',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-breadcrumb',
        label: 'Breadcrumb',
        url: '/ui/breadcrumb',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-buttons',
        label: 'Buttons',
        url: '/ui/buttons',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-cards',
        label: 'Cards',
        url: '/ui/cards',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-carousel',
        label: 'Carousel',
        url: '/ui/carousel',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-collapse',
        label: 'Collapse',
        url: '/ui/collapse',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-dropdowns',
        label: 'Dropdowns',
        url: '/ui/dropdowns',
        parentKey: 'base-ui',
      },
      {
        key: 'ul-ratio',
        label: 'Ratio',
        url: '/ui/ratio',
        parentKey: 'base-ui',
      },
      {
        key: 'ul-grid',
        label: 'Grid',
        url: '/ui/grid',
        parentKey: 'base-ui',
      },
      {
        key: 'ul-links',
        label: 'Links',
        url: '/ui/links',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-list-group',
        label: 'List Group',
        url: '/ui/list-group',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-modals',
        label: 'Modals',
        url: '/ui/modals',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-notifications',
        label: 'Notifications',
        url: '/ui/notifications',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-offcanvas',
        label: 'Offcanvas',
        url: '/ui/offcanvas',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-placeholders',
        label: 'Placeholders',
        url: '/ui/placeholders',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-pagination',
        label: 'Pagination',
        url: '/ui/pagination',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-popovers',
        label: 'Popovers',
        url: '/ui/popovers',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-progress',
        label: 'Progress',
        url: '/ui/progress',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-scrollspy',
        label: 'Scrollspy',
        url: '/ui/scrollspy',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-spinners',
        label: 'Spinners',
        url: '/ui/spinners',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-tabs',
        label: 'Tabs',
        url: '/ui/tabs',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-tooltips',
        label: 'Tooltips',
        url: '/ui/tooltips',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-typography',
        label: 'Typography',
        url: '/ui/typography',
        parentKey: 'base-ui',
      },
      {
        key: 'base-ui-utilities',
        label: 'Utilities',
        url: '/ui/utilities',
        parentKey: 'base-ui',
      },
    ],
  },
  {
    key: 'extended-ui',
    label: 'Extended UI',
    icon: 'ti-macro',
    collapsed: true,
    children: [
      {
        key: 'dragula',
        label: 'Dragula',
        url: '/extended-ui/dragula',
        parentKey: 'extended-ui',
      },
      {
        key: 'sweet-alert',
        label: 'Sweet Alert',
        url: '/extended-ui/sweet-alert',
        parentKey: 'extended-ui',
      },
      {
        key: 'ratings',
        label: 'Ratings',
        url: '/extended-ui/ratings',
        parentKey: 'extended-ui',
      },
      {
        key: 'scrollbar',
        label: 'Scrollbar',
        url: '/extended-ui/scrollbar',
        parentKey: 'extended-ui',
      },
    ],
  },
  {
    key: 'icons',
    label: 'Icons',
    icon: 'ti-icons',
    collapsed: true,
    children: [
      {
        key: 'remix',
        label: 'Remix',
        url: '/icons/remix',
        parentKey: 'icons',
      },
      {
        key: 'tabler',
        label: 'Tabler',
        url: '/icons/tabler',
        parentKey: 'icons',
      },
      {
        key: 'solar',
        label: 'Solar',
        url: '/icons/solar',
        parentKey: 'icons',
      },
    ],
  },
  {
    key: 'charts',
    label: 'Charts',
    icon: 'ti-chart-infographic',
    collapsed: true,
    children: [
      {
        key: 'area',
        label: 'Area',
        url: '/charts/area',
        parentKey: 'charts',
      },
      {
        key: 'bar',
        label: 'Bar',
        url: '/charts/bar',
        parentKey: 'charts',
      },
      {
        key: 'bubble',
        label: 'Bubble',
        url: '/charts/bubble',
        parentKey: 'charts',
      },
      {
        key: 'candlestick',
        label: 'Candlestick',
        url: '/charts/candlestick',
        parentKey: 'charts',
      },
      {
        key: 'column',
        label: 'Column',
        url: '/charts/column',
        parentKey: 'charts',
      },
      {
        key: 'heatmap',
        label: 'Heatmap',
        url: '/charts/heatmap',
        parentKey: 'charts',
      },
      {
        key: 'line',
        label: 'Line',
        url: '/charts/line',
        parentKey: 'charts',
      },
      {
        key: 'mixed',
        label: 'Mixed',
        url: '/charts/mixed',
        parentKey: 'charts',
      },
      {
        key: 'timeline-chart',
        label: 'Timeline',
        url: '/charts/timeline',
        parentKey: 'charts',
      },
      {
        key: 'boxplot',
        label: 'Boxplot',
        url: '/charts/boxplot',
        parentKey: 'charts',
      },
      {
        key: 'treemap',
        label: 'Treemap',
        url: '/charts/treemap',
        parentKey: 'charts',
      },
      {
        key: 'pie',
        label: 'Pie',
        url: '/charts/pie',
        parentKey: 'charts',
      },
      {
        key: 'radar',
        label: 'Radar',
        url: '/charts/radar',
        parentKey: 'charts',
      },
      {
        key: 'radialBar',
        label: 'RadialBar',
        url: '/charts/radialbar',
        parentKey: 'charts',
      },
      {
        key: 'scatter',
        label: 'Scatter',
        url: '/charts/scatter',
        parentKey: 'charts',
      },
      {
        key: 'polar',
        label: 'Polar Area',
        url: '/charts/polar',
        parentKey: 'charts',
      },
      {
        key: 'sparklines',
        label: 'Sparklines',
        url: '/charts/sparklines',
        parentKey: 'charts',
      },
    ],
  },
  {
    key: 'form',
    label: 'Forms',
    icon: 'ti-list-details',
    collapsed: true,
    children: [
      {
        key: 'basic-elements',
        label: 'Basic Elements',
        url: '/form/basic-elements',
        parentKey: 'form',
      },
      {
        key: 'inputmask',
        label: 'Inputmask',
        url: '/form/inputmask',
        parentKey: 'form',
      },
      {
        key: 'picker',
        label: 'Picker',
        url: '/form/picker',
        parentKey: 'form',
      },
      {
        key: 'select',
        label: 'Select',
        url: '/form/select',
        parentKey: 'form',
      },
      {
        key: 'slider',
        label: 'Range Slider',
        url: '/form/slider',
        parentKey: 'form',
      },
      {
        key: 'validation',
        label: 'Validation',
        url: '/form/validation',
        parentKey: 'form',
      },
      {
        key: 'wizard',
        label: 'Wizard',
        url: '/form/wizard',
        parentKey: 'form',
      },
      {
        key: 'file-uploads',
        label: 'File Uploads',
        url: '/form/file-uploads',
        parentKey: 'form',
      },
      {
        key: 'editors',
        label: 'Editors',
        url: '/form/editors',
        parentKey: 'form',
      },
      {
        key: 'layouts',
        label: 'Layouts',
        url: '/form/layouts',
        parentKey: 'form',
      },
    ],
  },
  {
    key: 'tables',
    label: 'Tables',
    icon: 'ti-table-row',
    collapsed: true,
    children: [
      {
        key: 'basic-tables',
        label: 'Basic Tables',
        url: '/tables/basic-tables',
        parentKey: 'tables',
      },
      {
        key: 'data-table',
        label: 'Data Tables',
        url: '/tables/datatable',
        parentKey: 'tables',
      },
    ],
  },
  {
    key: 'maps',
    label: 'Maps',
    icon: 'ti-map-2',
    collapsed: true,
    children: [
      {
        key: 'google',
        label: 'Google Maps',
        url: '/maps/google',
        parentKey: 'maps',
      },
      {
        key: 'vector',
        label: 'Vector Maps',
        url: '/maps/vector',
        parentKey: 'maps',
      },
      {
        key: 'leaflet',
        label: 'Leaflet Maps',
        url: '/maps/leaflet',
        parentKey: 'maps',
      },
    ],
  },

  {
    key: 'more',
    label: 'MORE',
    isTitle: true,
  },
  {
    key: 'layouts',
    label: 'Layouts',
    icon: 'ti-layout',
    collapsed: true,
    children: [
      {
        key: 'horizontal',
        label: 'Horizontal',
        url: '/horizontal',
        parentKey: 'layouts',
      },
      {
        key: 'detached',
        label: 'Detached',
        url: '/detached',
        parentKey: 'layouts',
      },
      {
        key: 'full',
        label: 'Full View',
        url: '/full-view',
        parentKey: 'layouts',
      },
      {
        key: 'fullscreen',
        label: 'FullScreen View',
        url: '/fullscreen-view',
        parentKey: 'layouts',
      },
      {
        key: 'hover',
        label: 'Hover Menu',
        url: '/hover-menu',
        parentKey: 'layouts',
      },
      {
        key: 'compact',
        label: 'Compact',
        url: '/compact-menu',
        parentKey: 'layouts',
      },
      {
        key: 'icon-view',
        label: 'Icon View',
        url: '/icon-view',
        parentKey: 'layouts',
      },
    ]
  },
  {
    key: 'multi-level',
    label: 'Multi Level',
    icon: 'ti-share',
    collapsed: true,
    children: [
      {
        key: 'second-level',
        label: 'Second Level',
        parentKey: 'multi-level',
        collapsed: true,
        children: [
          {
            key: 'item1',
            label: 'Item 1',
            parentKey: 'second-level',
          },
          {
            key: 'item2',
            label: 'Item 2',
            parentKey: 'second-level',
          },
        ],
      },
      {
        key: 'third-level',
        label: 'Third Level',
        parentKey: 'multi-level',
        collapsed: true,
        children: [
          {
            key: 'item1',
            label: 'Item 1',
            parentKey: 'second-level',
          },
          {
            key: 'item2',
            label: 'Item 2',
            parentKey: 'second-level',
            collapsed: true,
            children: [
              {
                key: 'item2.1',
                label: 'Item 2.1',
                parentKey: 'item2',
              },
              {
                key: 'item2.2',
                label: 'Item 2.2',
                parentKey: 'item2',
              },
            ],
          },
        ],
      },
    ],
  },
]

export const HORIZONTAL_MENU_ITEM: MenuItemType[] = [
  {
    key: 'dashboards',
    label: 'Dashboards',
    icon: 'ti-dashboard',
    url: '/index',
  },
  {
    key: 'apps',
    label: 'Apps',
    icon: 'ti-apps',
    children: [
      {
        key: 'chat',
        label: 'Chat',
        icon: 'ti-message',
        url: '/apps/chat',
      },
      {
        key: 'calendar',
        label: 'Calendar',
        icon: 'ti-calendar',
        url: '/apps/calendar',
        parentKey: 'apps',
      },
      {
        key: 'email',
        label: 'Email',
        icon: 'ti-mailbox',
        url: '/apps/email',
        parentKey: 'apps',
      },
      {
        key: 'file-manager',
        label: 'File Manager',
        icon: 'ti-folders',
        url: '/apps/file-manager',
        parentKey: 'apps',
      },
      {
        key: 'users',
        label: 'Users',
        icon: 'ti-user-square-rounded',
        collapsed: true,
        children: [
          {
            key: 'contacts',
            label: 'Contacts',
            url: '/apps/user-contact',
            parentKey: 'users',
          },
          {
            key: 'profile',
            label: 'Profile',
            url: '/apps/user-profile',
            parentKey: 'users',
          }
        ],
      },
      {
        key: 'project',
        label: 'Projects',
        icon: 'ti-briefcase',
        url: '/apps/projects',
      },
      {
        key: 'tasks',
        label: 'Tasks',
        icon: 'ti-layout-kanban',
        children: [
          {
            key: 'kanban',
            label: 'Kanban',
            url: '/apps/kanban',
            parentKey: 'tasks',
          },
          {
            key: 'detail',
            label: 'View Detail',
            url: '/apps/task-detail',
            parentKey: 'tasks',
          }
        ],
      },
      {
        key: 'invoice',
        label: 'Invoice',
        parentKey: 'apps',
        children: [
          {
            key: 'invoices',
            label: 'Invoice',
            url: '/invoice/invoices',
            parentKey: 'invoice',
          },
          {
            key: 'view-invoice',
            label: 'View Invoice',
            url: '/invoice/view',
            parentKey: 'invoice',
          },
          {
            key: 'create-invoice',
            label: 'Create Invoice',
            url: '/invoice/create',
            parentKey: 'invoice',
          },
        ],
      },
    ],
  },
  {
    key: 'pages',
    label: 'Pages',
    icon: 'ti-package',
    children: [
      {
        key: 'auth',
        label: 'Authentication',
        parentKey: 'pages',
        children: [
          {
            key: 'login',
            label: 'Login',
            url: '/auth/login',
            parentKey: 'auth',
          },
          {
            key: 'register',
            label: 'Register',
            url: '/auth/register',
            parentKey: 'auth',
          },
          {
            key: 'logout',
            label: 'Logout',
            url: '/auth/logout',
            parentKey: 'auth',
          },
          {
            key: 'recover-password',
            label: 'Recover Password',
            url: '/auth/recover-password',
            parentKey: 'auth',
          },
          {
            key: 'create-password',
            label: 'Create Password',
            url: '/auth/create-password',
            parentKey: 'auth',
          },
          {
            key: 'lock-screen',
            label: 'Lock Screen',
            url: '/auth/lock-screen',
            parentKey: 'auth',
          },
          {
            key: 'confirm-mail',
            label: 'Confirm Mail',
            url: '/auth/confirm-mail',
            parentKey: 'auth',
          },
          {
            key: 'login-pin',
            label: 'Login with PIN',
            url: '/auth/pin-login',
            parentKey: 'auth',
          },
        ],
      },
      {
        key: 'errors',
        label: 'Error Pages',
        parentKey: 'pages',
        children: [
          {
            key: 'error-401',
            label: '401 Unauthorized',
            url: '/errors-401',
            parentKey: 'errors',
          },
          {
            key: 'error-400',
            label: '400 Bad Reques',
            url: '/error-400',
            parentKey: 'errors',
          },
          {
            key: 'error-403',
            label: '403 Forbidden',
            url: '/error-403',
            parentKey: 'errors',
          },
          {
            key: 'error-404',
            label: '404 Not Found',
            url: '/error-404',
            parentKey: 'errors',
          },
          {
            key: 'error-500',
            label: '500 Internal Server',
            url: '/error-500',
            parentKey: 'errors',
          },
          {
            key: 'service-unavailable',
            label: 'Service Unavailable',
            url: '/service-unavailable',
            parentKey: 'errors',
          },
        ],
      },
      {
        key: 'starter-page',
        label: 'Starter Page',
        url: '/pages/starter-page',
        parentKey: 'pages',
      },
      {
        key: 'pricing',
        label: 'Pricing',
        url: '/pages/Pricing',
        parentKey: 'pages',
      },
      {
        key: 'faq',
        label: 'FAQ',
        url: '/pages/faq',
        parentKey: 'pages',
      },
      {
        key: 'pricing-one',
        label: 'Pricing One',
        url: '/pricing/pricing-one',
        parentKey: 'pages',
      },
      {
        key: 'pricing-two',
        label: 'Pricing Two',
        url: '/pricing/pricing-two',
        parentKey: 'pages',
      },
      {
        key: 'maintenance',
        label: 'Maintenance',
        url: 'maintenance',
        parentKey: 'pages',
      },
      {
        key: 'timeline',
        label: 'Timeline',
        url: '/pages/timeline',
        parentKey: 'pages',
      },
    ],
  },
  {
    key: 'components',
    label: 'Components',
    icon: 'ti-components',
    children: [
      {
        key: 'base-ui',
        label: 'Base UI',
        children: [
          {
            key: 'base-ui-accordions',
            label: 'Accordions',
            url: '/ui/accordions',
            parentKey: 'base-ui',
          },
          {
            key: 'base-ui-alerts',
            label: 'Alerts',
            url: '/ui/alerts',
            parentKey: 'base-ui',
          },
          {
            key: 'base-ui-avatars',
            label: 'Avatars',
            url: '/ui/avatars',
            parentKey: 'base-ui',
          },
          {
            key: 'base-ui-badges',
            label: 'Badges',
            url: '/ui/badges',
            parentKey: 'base-ui',
          },
          {
            key: 'base-ui-breadcrumb',
            label: 'Breadcrumb',
            url: '/ui/breadcrumb',
            parentKey: 'base-ui',
          },
          {
            key: 'base-ui-buttons',
            label: 'Buttons',
            url: '/ui/buttons',
            parentKey: 'base-ui',
          },
          {
            key: 'base-ui-cards',
            label: 'Cards',
            url: '/ui/cards',
            parentKey: 'base-ui',
          },
          {
            key: 'base-ui-carousel',
            label: 'Carousel',
            url: '/ui/carousel',
            parentKey: 'base-ui',
          },
          {
            key: 'base-ui-collapse',
            label: 'Collapse',
            url: '/ui/collapse',
            parentKey: 'base-ui',
          },
          {
            key: 'base-ui-dropdowns',
            label: 'Dropdowns',
            url: '/ui/dropdowns',
            parentKey: 'base-ui',
          },
          {
            key: 'ul-ratio',
            label: 'Ratio',
            url: '/ui/ratio',
            parentKey: 'base-ui',
          },
          {
            key: 'ul-grid',
            label: 'Grid',
            url: '/ui/grid',
            parentKey: 'base-ui',
          },
          {
            key: 'ul-links',
            label: 'Links',
            url: '/ui/links',
            parentKey: 'base-ui',
          },
          {
            key: 'base-ui-list-group',
            label: 'List Group',
            url: '/ui/list-group',
            parentKey: 'base-ui',
          },
          {
            key: 'base-ui-modals',
            label: 'Modals',
            url: '/ui/modals',
            parentKey: 'base-ui',
          },
          {
            key: 'base-ui-notifications',
            label: 'Notifications',
            url: '/ui/notifications',
            parentKey: 'base-ui',
          },
          {
            key: 'base-ui-offcanvas',
            label: 'Offcanvas',
            url: '/ui/offcanvas',
            parentKey: 'base-ui',
          },
          {
            key: 'base-ui-placeholders',
            label: 'Placeholders',
            url: '/ui/placeholders',
            parentKey: 'base-ui',
          },
          {
            key: 'base-ui-pagination',
            label: 'Pagination',
            url: '/ui/pagination',
            parentKey: 'base-ui',
          },
          {
            key: 'base-ui-popovers',
            label: 'Popovers',
            url: '/ui/popovers',
            parentKey: 'base-ui',
          },
          {
            key: 'base-ui-progress',
            label: 'Progress',
            url: '/ui/progress',
            parentKey: 'base-ui',
          },
          {
            key: 'base-ui-spinners',
            label: 'Spinners',
            url: '/ui/spinners',
            parentKey: 'base-ui',
          },
          {
            key: 'base-ui-tabs',
            label: 'Tabs',
            url: '/ui/tabs',
            parentKey: 'base-ui',
          },
          {
            key: 'base-ui-tooltips',
            label: 'Tooltips',
            url: '/ui/tooltips',
            parentKey: 'base-ui',
          },
          {
            key: 'base-ui-typography',
            label: 'Typography',
            url: '/ui/typography',
            parentKey: 'base-ui',
          },
          {
            key: 'base-ui-utilities',
            label: 'Utilities',
            url: '/ui/utilities',
            parentKey: 'base-ui',
          },
        ],
      },
      {
        key: 'extended-ui-pages',
        label: 'Extended UI',
        children: [
          {
            key: 'dragula',
            label: 'Dragula',
            url: '/extended-ui/dragula',
            parentKey: 'extended-ui-pages',
          },
          {
            key: 'sweet-alert',
            label: 'Sweet Alert',
            url: '/extended-ui/sweet-alert',
            parentKey: 'extended-ui-pages',
          },
          {
            key: 'ratings',
            label: 'Ratings',
            url: '/extended-ui/ratings',
            parentKey: 'extended-ui-pages',
          },
          {
            key: 'scrollbar',
            label: 'Scrollbar',
            url: '/extended-ui/scrollbar',
            parentKey: 'extended-ui-pages',
          },
        ],
      },
      {
        key: 'forms',
        label: 'Forms',
        children: [
          {
            key: 'basic',
            label: 'Basic Elements',
            url: '/form/basic-elements',
            parentKey: 'forms',
          },
          {
            key: 'inputmask',
            label: 'Inputmask',
            url: '/form/inputmask',
            parentKey: 'forms',
          },
          {
            key: 'picker',
            label: 'Picker',
            url: '/form/picker',
            parentKey: 'forms',
          },
          {
            key: 'select',
            label: 'Select',
            url: '/form/select',
            parentKey: 'forms',
          },
          {
            key: 'slider',
            label: 'Range Slider',
            url: '/form/slider',
            parentKey: 'forms',
          },
          {
            key: 'validation',
            label: 'Validation',
            url: '/form/validation',
            parentKey: 'forms',
          },
          {
            key: 'wizard',
            label: 'Wizard',
            url: '/form/wizard',
            parentKey: 'forms',
          },
          {
            key: 'file-uploads',
            label: 'File Uploads',
            url: '/form/file-uploads',
            parentKey: 'forms',
          },
          {
            key: 'editors',
            label: 'Editors',
            url: '/form/editors',
            parentKey: 'forms',
          },
          {
            key: 'layouts',
            label: 'Layouts',
            url: '/form/layouts',
            parentKey: 'forms',
          },
        ],
      },
      {
        key: 'charts',
        label: 'charts',
        children: [
          {
            key: 'area',
            label: 'area',
            url: '/charts/area',
            parentKey: 'charts',
          },
          {
            key: 'bar',
            label: 'Bar',
            url: '/charts/bar',
            parentKey: 'charts',
          },
          {
            key: 'bubble',
            label: 'Bubble',
            url: '/charts/bubble',
            parentKey: 'charts',
          },
          {
            key: 'candlestick',
            label: 'Candlestick',
            url: '/charts/candlestick',
            parentKey: 'charts',
          },
          {
            key: 'column',
            label: 'Column',
            url: '/charts/column',
            parentKey: 'charts',
          },
          {
            key: 'heatmap',
            label: 'Heatmap',
            url: '/charts/heatmap',
            parentKey: 'charts',
          },
          {
            key: 'line',
            label: 'Line',
            url: '/charts/line',
            parentKey: 'charts',
          },
          {
            key: 'mixed',
            label: 'Mixed',
            url: '/charts/mixed',
            parentKey: 'charts',
          },
          {
            key: 'timeline-chart',
            label: 'Timeline',
            url: '/charts/timeline',
            parentKey: 'charts',
          },
          {
            key: 'boxplot',
            label: 'Boxplot',
            url: '/charts/boxplot',
            parentKey: 'charts',
          },
          {
            key: 'treemap',
            label: 'Treemap',
            url: '/charts/treemap',
            parentKey: 'charts',
          },
          {
            key: 'pie',
            label: 'Pie',
            url: '/charts/pie',
            parentKey: 'charts',
          },
          {
            key: 'radar',
            label: 'Radar',
            url: '/charts/radar',
            parentKey: 'charts',
          },
          {
            key: 'radialBar',
            label: 'RadialBar',
            url: '/charts/radialbar',
            parentKey: 'charts',
          },
          {
            key: 'scatter',
            label: 'Scatter',
            url: '/charts/scatter',
            parentKey: 'charts',
          },
          {
            key: 'polar',
            label: 'Polar Area',
            url: '/charts/polar',
            parentKey: 'charts',
          },
          {
            key: 'sparklines',
            label: 'Sparklines',
            url: '/charts/sparklines',
            parentKey: 'charts',
          },
        ],
      },
      {
        key: 'tables',
        label: 'Tables',
        children: [
          {
            key: 'basic',
            label: 'Basic Tables',
            url: '/tables/basic-tables',
            parentKey: 'tables',
          },
          {
            key: 'gridJs',
            label: 'GridJs Tables',
            url: '/tables/datatable',
            parentKey: 'tables',
          },
        ],
      },
      {
        key: 'icons',
        label: 'Icons',
        children: [
          {
            key: 'remix',
            label: 'Remix',
            url: '/icons/remix',
            parentKey: 'icons',
          },
          {
            key: 'tabler',
            label: 'Tabler',
            url: '/icons/tabler',
            parentKey: 'icons',
          },
          {
            key: 'solar',
            label: 'Solar',
            url: '/icons/solar',
            parentKey: 'icons',
          },
        ],
      },
      {
        key: 'maps',
        label: 'Maps',
        children: [
          {
            key: 'google',
            label: 'Google Maps',
            url: '/maps/google',
            parentKey: 'maps',
          },
          {
            key: 'vector',
            label: 'Vector Maps',
            url: '/maps/vector',
            parentKey: 'maps',
          },
          {
            key: 'leaflet',
            label: 'Leaflet Maps',
            url: '/maps/leaflet',
            parentKey: 'maps',
          },
        ],
      },]
  },
  {
    key: 'layouts',
    label: 'Layouts',
    icon: 'ti-layout',
    collapsed: true,
    children: [
      {
        key: 'horizontal',
        label: 'Horizontal',
        url: '/horizontal',
        parentKey: 'layouts',
      },
      {
        key: 'detached',
        label: 'Detached',
        url: '/detached',
        parentKey: 'layouts',
      },
      {
        key: 'full',
        label: 'Full View',
        url: '/full-view',
        parentKey: 'layouts',
      },
      {
        key: 'fullscreen',
        label: 'FullScreen View',
        url: '/fullscreen-view',
        parentKey: 'layouts',
      },
      {
        key: 'hover',
        label: 'Hover Menu',
        url: '/hover-menu',
        parentKey: 'layouts',
      },
      {
        key: 'compact',
        label: 'Compact',
        url: '/compact-menu',
        parentKey: 'layouts',
      },
      {
        key: 'icon-view',
        label: 'Icon View',
        url: '/icon-view',
        parentKey: 'layouts',
      }
    ]
  },
]
