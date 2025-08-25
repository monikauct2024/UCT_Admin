import { Component } from '@angular/core';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { listGroup, upcomingRemider } from './data';

@Component({
  selector: 'app-user-profile',
  imports: [NgbDropdownModule],
  templateUrl: './user-profile.component.html',
  styles: ``
})
export class UserProfileComponent {
  listGroup = listGroup;
  upcomingRemider = upcomingRemider;
  title = "User Profile"
}
