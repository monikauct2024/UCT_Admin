import { Component } from '@angular/core'
import { currency } from '@common/constants'

@Component({
  selector: 'basic-tables',
  standalone: true,
  imports: [],
  templateUrl: './basic-tables.component.html',
  styles: ``,
})
export class BasicTablesComponent {
  currency = currency
}
