import { Component } from '@angular/core'
import { FlatpickrDirective } from '@core/directive/flatpickr.directive'

@Component({
  selector: 'picker',
  standalone: true,
  imports: [FlatpickrDirective],
  templateUrl: './picker.component.html',
  styles: ``,
})
export class PickerComponent {
  title = "picker"

}
