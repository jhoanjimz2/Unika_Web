import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TokenozeBannerComponent } from './tokenoze-banner-main.component';

describe('TokenozeBannerComponent', () => {
  let component: TokenozeBannerComponent;
  let fixture: ComponentFixture<TokenozeBannerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TokenozeBannerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TokenozeBannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
