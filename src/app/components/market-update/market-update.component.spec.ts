import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarketUpdateComponent } from './market-update.component';

describe('MarketUpdateComponent', () => {
  let component: MarketUpdateComponent;
  let fixture: ComponentFixture<MarketUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MarketUpdateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MarketUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
