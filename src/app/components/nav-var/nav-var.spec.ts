import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavVar } from './nav-var';

describe('NavVar', () => {
  let component: NavVar;
  let fixture: ComponentFixture<NavVar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavVar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavVar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
