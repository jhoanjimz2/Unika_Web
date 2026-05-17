import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TokenizeBusinessComponent } from './tokenize-business.component';

describe('TokenizeBusinessComponent', () => {
  let component: TokenizeBusinessComponent;
  let fixture: ComponentFixture<TokenizeBusinessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TokenizeBusinessComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TokenizeBusinessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
