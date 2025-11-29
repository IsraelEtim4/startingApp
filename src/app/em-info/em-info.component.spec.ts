import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmInfoComponent } from './em-info.component';

describe('EmInfoComponent', () => {
  let component: EmInfoComponent;
  let fixture: ComponentFixture<EmInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EmInfoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
