import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IvrCenter } from './ivr-center';

describe('IvrCenter', () => {
  let component: IvrCenter;
  let fixture: ComponentFixture<IvrCenter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IvrCenter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IvrCenter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
