import { Component } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { SimplebarAngularModule } from 'simplebar-angular';
import {
  CdkDragDrop,
  CdkDrag,
  CdkDropList,
  CdkDropListGroup,
  moveItemInArray,
  transferArrayItem,
} from '@angular/cdk/drag-drop';

import { CommonModule } from '@angular/common';


export type TaskType = {
  id: string
  title: string
  description: string
  priority: 'high' | 'medium' | 'low'
  deadline: string
  assignees: { image: string }[]
}

const avatar1 = 'assets/images/users/avatar-1.jpg';
const avatar2 = 'assets/images/users/avatar-2.jpg';
const avatar3 = 'assets/images/users/avatar-3.jpg';
const avatar4 = 'assets/images/users/avatar-4.jpg';
const avatar5 = 'assets/images/users/avatar-5.jpg';
const avatar6 = 'assets/images/users/avatar-6.jpg';
const avatar7 = 'assets/images/users/avatar-7.jpg';
const avatar8 = 'assets/images/users/avatar-8.jpg';
const avatar9 = 'assets/images/users/avatar-9.jpg';
const avatar10 = 'assets/images/users/avatar-10.jpg';

@Component({
  selector: 'app-kanban',
  imports: [SimplebarAngularModule, NgbDropdownModule, RouterModule, CdkDropListGroup, CdkDropList, CdkDrag, CommonModule],
  templateUrl: './kanban.component.html',
  styles: ``
})
export class KanbanComponent {
  title = "Kanban"

  taskList1: TaskType[] = [
    {
      id: "1",
      title: "iOS App home page",
      description: "There are many variations of passages of Lorem Ipsum available.",
      priority: "high",
      deadline: "2018-10-16",
      assignees: [
        { image: avatar1 },
        { image: avatar3 },
      ],
    },
    {
      id: "2",
      title: "Topnav layout design",
      description: "Many desktop publishing packages and web page.",
      priority: "low",
      deadline: "2018-11-22",
      assignees: [
        { image: avatar2 },
      ],
    },
    {
      id: "3",
      title: "Invite user to a project",
      description: "If you are going to use a passage of Lorem Ipsum.",
      priority: "high",
      deadline: "2018-10-15",
      assignees: [
        { image: avatar5 },
      ],
    },
    {
      id: "4",
      title: "Write a release note",
      description: "There are many variations of passages of Lorem Ipsum available.",
      priority: "medium",
      deadline: "2018-12-03",
      assignees: [
        { image: avatar6 },
        { image: avatar7 },
      ],
    },
  ];

  taskList2: TaskType[] = [
    {
      id: "6",
      title: "Enable analytics tracking",
      description: "It has roots in a piece of classical Latin literature from 45 BC.",
      priority: "medium",
      deadline: "2018-09-18",
      assignees: [
        { image: avatar8 },
      ],
    },
    {
      id: "7",
      title: "Kanban board design",
      description: "All the Lorem Ipsum generators on the Internet tend to repeat predefined.",
      priority: "high",
      deadline: "2018-10-30",
      assignees: [
        { image: avatar9 },
        { image: avatar10 },
      ],
    },
    {
      id: "8",
      title: "Code HTML email template",
      description: "There are many variations of passages of Lorem Ipsum available.",
      priority: "low",
      deadline: "2018-11-23",
      assignees: [
        { image: avatar1 },
        { image: avatar3 },
      ],
    },
  ];

  taskList3: TaskType[] = [
    {
      id: "10",
      title: "Brand logo design",
      description: "Various versions have evolved over the years, sometimes by accident.",
      priority: "low",
      deadline: "2018-06-13",
      assignees: [
        { image: avatar3 },
      ],
    },
    {
      id: "11",
      title: "Improve animation loader",
      description:
        "A handful of model sentence structures, to generate Lorem Ipsum which looks reasonable.",
      priority: "medium",
      deadline: "2018-10-16",
      assignees: [
        { image: avatar4 },
        { image: avatar7 },
      ],
    },
    {
      id: "12",
      title: "Dashboard Re-design",
      description: "There are many variations of passages of Lorem Ipsum available.",
      priority: "high",
      deadline: "2018-10-16",
      assignees: [
        { image: avatar5 },
        { image: avatar9 },
      ],
    },
    {
      id: "13",
      title: "iOS App home page",
      description:
        "You need to be sure there isn't anything embarrassing hidden in the middle of text.",
      priority: "low",
      deadline: "2018-10-16",
      assignees: [
        { image: avatar10 },
      ],
    },
  ]

  drop(event: CdkDragDrop<any[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex,
      );
    }
  }

}
