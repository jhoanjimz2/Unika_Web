import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TokenizeIdeaComponent }     from './tokenize-idea.component';

describe('TokenizeIdeaComponent', () => {
  let component: TokenizeIdeaComponent;
  let fixture: ComponentFixture<TokenizeIdeaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TokenizeIdeaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TokenizeIdeaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
