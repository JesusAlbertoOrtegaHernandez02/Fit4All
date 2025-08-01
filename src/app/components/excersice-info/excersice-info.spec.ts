import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExcersiceInfo } from './excersice-info';

describe('ExcersiceInfo', () => {
  let component: ExcersiceInfo;
  let fixture: ComponentFixture<ExcersiceInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExcersiceInfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExcersiceInfo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
