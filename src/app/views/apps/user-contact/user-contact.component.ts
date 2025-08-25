import { Component } from '@angular/core';
import { userContact } from './data';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-user-contact',
  imports: [NgbDropdownModule,RouterModule],
  templateUrl: './user-contact.component.html',
  styles: ``
})
export class UserContactComponent {
  userContact = userContact;
  title="User Contact"
}
