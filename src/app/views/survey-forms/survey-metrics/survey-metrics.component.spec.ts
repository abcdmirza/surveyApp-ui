import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SurveyMetricsComponent } from './survey-metrics.component';

describe('SurveyMetricsComponent', () => {
  let component: SurveyMetricsComponent;
  let fixture: ComponentFixture<SurveyMetricsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SurveyMetricsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SurveyMetricsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
