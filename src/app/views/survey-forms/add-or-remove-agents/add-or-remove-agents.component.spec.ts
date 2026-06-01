import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddOrRemoveAgentsComponent } from './add-or-remove-agents.component';

describe('AddOrRemoveAgentsComponent', () => {
  let component: AddOrRemoveAgentsComponent;
  let fixture: ComponentFixture<AddOrRemoveAgentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddOrRemoveAgentsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddOrRemoveAgentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
