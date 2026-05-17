import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuccessfulTokenizationsComponent } from './successful-tokenizations.component';

describe('SuccessfulTokenizationsComponent', () => {
  let component: SuccessfulTokenizationsComponent;
  let fixture: ComponentFixture<SuccessfulTokenizationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuccessfulTokenizationsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SuccessfulTokenizationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
