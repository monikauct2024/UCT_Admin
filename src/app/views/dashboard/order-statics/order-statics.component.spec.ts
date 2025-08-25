import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderStaticsComponent } from './order-statics.component';

describe('OrderStaticsComponent', () => {
  let component: OrderStaticsComponent;
  let fixture: ComponentFixture<OrderStaticsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderStaticsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrderStaticsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
