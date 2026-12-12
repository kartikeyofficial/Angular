import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SetGet } from './set-get';

describe('SetGet', () => {
  let component: SetGet;
  let fixture: ComponentFixture<SetGet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SetGet],
    }).compileComponents();

    fixture = TestBed.createComponent(SetGet);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
