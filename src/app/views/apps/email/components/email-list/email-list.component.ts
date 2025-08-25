import { Component, CUSTOM_ELEMENTS_SCHEMA, EventEmitter, inject, Output, signal, WritableSignal, type TemplateRef } from '@angular/core';
import { NgbModal, NgbModalModule, NgbOffcanvas, NgbOffcanvasModule, NgbTooltipModule, OffcanvasDismissReasons, type NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { emailsData } from '../../data';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'email-list',
  standalone: true,
  imports: [NgbTooltipModule,DatePipe,NgbModalModule,NgbOffcanvasModule],
  templateUrl: './email-list.component.html',
  styles: ``,
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class EmailListComponent {
  @Output() composeButtonClicked = new EventEmitter();
  private offcanvasService = inject(NgbOffcanvas);


  emails = emailsData
  openComposeSidebar() {
    this.composeButtonClicked.emit();
  }
  openEnd(content: TemplateRef<HTMLElement>) {
    this.offcanvasService.open(content, { position: 'end',panelClass:' w-lg-50 d-flex justify-content-end' })
  }

}
