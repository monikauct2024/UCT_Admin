import { Component } from '@angular/core'
import { FileUploaderComponent } from '@components/file-uploader.component'

@Component({
  selector: 'file-uploads',
  standalone: true,
  imports: [FileUploaderComponent],
  templateUrl: './file-uploads.component.html',
  styles: ``,
})
export class FileUploadsComponent {
  title = "Upload"

}
