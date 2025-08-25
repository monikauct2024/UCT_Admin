import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopSellingproductComponent } from './top-sellingproduct.component';

describe('TopSellingproductComponent', () => {
  let component: TopSellingproductComponent;
  let fixture: ComponentFixture<TopSellingproductComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopSellingproductComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopSellingproductComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
