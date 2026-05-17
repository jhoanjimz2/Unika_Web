import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DownloadWebappComponent } from './download-webapp.component';

describe('DownloadWebappComponent', () => {
  let component: DownloadWebappComponent;
  let fixture: ComponentFixture<DownloadWebappComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DownloadWebappComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DownloadWebappComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
