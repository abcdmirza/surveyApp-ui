import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomepageTenantComponent } from './homepage-tenant.component';

describe('HomepageTenantComponent', () => {
  let component: HomepageTenantComponent;
  let fixture: ComponentFixture<HomepageTenantComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HomepageTenantComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomepageTenantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
