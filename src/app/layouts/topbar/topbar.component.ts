import {changetheme} from '@/store/layout/layout-action';
import type {LayoutState} from '@/store/layout/layout-reducers';
import {getLayoutColor} from '@/store/layout/layout-selector';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  inject,
  Input,
  type OnInit,
  Output,
  type TemplateRef
} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {NgbDropdownModule, NgbModal, NgbModalModule, NgbOffcanvasModule} from '@ng-bootstrap/ng-bootstrap';
import {Store} from '@ngrx/store';
import {SimplebarAngularModule} from 'simplebar-angular';
import {splitArray} from '@core/helper/utils';
import {currency} from '@common/constants';
import {logout} from '@/store/authentication/authentication.actions';
import {appData, languages} from './data';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [NgbOffcanvasModule, NgbDropdownModule, SimplebarAngularModule, NgbModalModule, RouterLink],
  templateUrl: './topbar.component.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  styles: ``
})
export class TopbarComponent implements OnInit {
  currency = currency
  languageList = languages
  appsChunks = splitArray(appData, 3);
  @Input() title!: string
  @Input() subTitle!: string
  @Output() settingsButtonClicked = new EventEmitter();
  @Output() mobileMenuButtonClicked = new EventEmitter();
  scrollPosition: number = 0;

  private modalService = inject(NgbModal);

  router = inject(Router);
  store = inject(Store);

  color!: string;

  open(content: TemplateRef<any>) {
    this.modalService.open(content, { size: "lg" })
  }

  ngOnInit(): void {
    this.initTopbarScroll();
    this.store.select('layout').subscribe((data: LayoutState) => {
      this.color = data.LAYOUT_THEME;
    });
  }

  ngOnDestroy(): void {
    // Clean up the event listener when the component is destroyed
    window.removeEventListener('scroll', this.onScroll);
  }

  settingMenu() {
    this.settingsButtonClicked.emit();
  }

  toggleMobileMenu() {
    this.mobileMenuButtonClicked.emit();
  }


  changeTheme() {
    const color = document.documentElement.getAttribute('data-bs-theme');
    if (color == 'light') {
      this.store.dispatch(changetheme({ color: 'dark' }));
    } else {
      this.store.dispatch(changetheme({ color: 'light' }));
    }
    this.store.select(getLayoutColor).subscribe((color) => {
      document.documentElement.setAttribute('data-bs-theme', color);
    });
  }

  logout() {
    this.store.dispatch(logout())
  }

  initTopbarScroll(): void {
    // The method will set up the scroll event listener
    window.addEventListener('scroll', this.onScroll);
  }

  // The function that gets triggered on scroll
  onScroll = (): void => {
    this.scrollPosition = window.scrollY;
    const topbar = document.getElementById('header');
    if (topbar) {
      if (this.scrollPosition >= 25) {
        topbar.classList.add('topbar-active');
      } else {
        topbar.classList.remove('topbar-active');
      }
    }
  };


}
