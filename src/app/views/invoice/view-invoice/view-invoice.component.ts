import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core'
import { currency } from '@common/constants'

@Component({
  selector: 'view-invoice',
  standalone: true,
  imports: [],
  templateUrl: './view-invoice.component.html',
  styles: ``,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ViewInvoiceComponent {
  currency = currency
  title = "View Invoice"
}
