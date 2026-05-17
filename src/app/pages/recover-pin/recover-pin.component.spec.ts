import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecoverPinComponent } from './recover-pin.component';

describe('RecoverPinComponent', () => {
  let component: RecoverPinComponent;
  let fixture: ComponentFixture<RecoverPinComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecoverPinComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecoverPinComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
