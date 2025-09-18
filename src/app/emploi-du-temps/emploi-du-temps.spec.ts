import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmploiDuTempsComponent } from './emploi-du-temps';

describe('EmploiDuTemps', () => {
  let component: EmploiDuTempsComponent;
  let fixture: ComponentFixture<EmploiDuTempsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmploiDuTempsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmploiDuTempsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
