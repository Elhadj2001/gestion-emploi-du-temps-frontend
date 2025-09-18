import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminInscriptionsComponent } from './admin-inscriptions';

describe('AdminInscriptions', () => {
  let component: AdminInscriptionsComponent;
  let fixture: ComponentFixture<AdminInscriptionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminInscriptionsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminInscriptionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
