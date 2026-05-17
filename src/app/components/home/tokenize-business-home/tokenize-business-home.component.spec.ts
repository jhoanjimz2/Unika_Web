import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TokenizeBusinessHomeComponent } from './tokenize-business-home.component';

describe('TokenizeBusinessHomeComponent', () => {
  let component: TokenizeBusinessHomeComponent;
  let fixture: ComponentFixture<TokenizeBusinessHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TokenizeBusinessHomeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TokenizeBusinessHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
