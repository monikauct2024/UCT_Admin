import type { Route } from "@angular/router";
import { ChatComponent } from "./chat/chat.component";
import { CalendarComponent } from "./calendar/calendar.component";
import { EmailComponent } from "./email/email.component";
import { FileManagerComponent } from "./file-manager/file-manager.component";
import { UserProfileComponent } from "./user-profile/user-profile.component";
import { UserContactComponent } from "./user-contact/user-contact.component";
import { ProjectsComponent } from "./projects/projects.component";
import { KanbanComponent } from "./tasks/kanban/kanban.component";
import { ViewDetailComponent } from "./tasks/view-detail/view-detail.component";

export const APPS_ROUTES: Route[] = [
  {
    path: 'chat',
    component: ChatComponent,
    data: { title: 'Chat' }
  },
  {
    path: 'calendar',
    component: CalendarComponent,
    data: { title: 'Calendar' }
  }, {
    path: 'projects',
    component: ProjectsComponent,
    data: { title: 'Project' }
  },
  {
    path: 'email',
    component: EmailComponent,
    data: { title: 'Email' }
  },
  {
    path: 'file-manager',
    component: FileManagerComponent,
    data: { title: 'File Manager' }
  },
  {
    path: 'user-profile',
    component: UserProfileComponent,
    data: { title: 'User Profile' }
  },
  {
    path: 'user-contact',
    component: UserContactComponent,
    data: { title: 'User Contact' }
  },
  {
    path: 'kanban',
    component: KanbanComponent,
    data: { title: 'Kanban' }
  },
  {
    path: 'task-detail',
    component: ViewDetailComponent,
    data: { title: 'Task Detail' }
  },
]