import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetachedComponent } from './detached.component';

describe('DetachedComponent', () => {
  let component: DetachedComponent;
  let fixture: ComponentFixture<DetachedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetachedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetachedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
