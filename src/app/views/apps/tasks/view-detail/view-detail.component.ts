import { AfterViewInit, Component, ElementRef, Input } from '@angular/core';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import Dropzone from 'dropzone';

@Component({
  selector: 'app-view-detail',
  imports: [NgbDropdownModule],
  templateUrl: './view-detail.component.html',
  styles: ``
})
export class ViewDetailComponent implements AfterViewInit {
  @Input() actionUrl!: string; // URL for file upload
  @Input() previewsContainer!: string; // Selector for preview container
  @Input() uploadPreviewTemplate!: string; // Template for upload preview
  title = "View Detail"
  constructor(private el: ElementRef) { }

  ngAfterViewInit(): void {
    const dropzoneElement = this.el.nativeElement.querySelector('[data-plugin="dropzone"]');

    if (dropzoneElement) {
      const options: Dropzone.DropzoneOptions = {
        url: this.actionUrl || '/',
        // autoDiscover: false,
        previewsContainer: this.previewsContainer,
      };

      if (this.uploadPreviewTemplate) {
        const templateElement = document.querySelector(this.uploadPreviewTemplate);
        if (templateElement) {
          options.previewTemplate = templateElement.innerHTML;
        }
      }

      new Dropzone(dropzoneElement, options);
    }
  }
}


