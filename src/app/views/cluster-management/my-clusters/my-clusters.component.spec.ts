import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyClustersComponent } from './my-clusters.component';

describe('MyClustersComponent', () => {
  let component: MyClustersComponent;
  let fixture: ComponentFixture<MyClustersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MyClustersComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyClustersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
