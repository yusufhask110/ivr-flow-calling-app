import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IvrDesigner } from './ivr-designer';

describe('IvrDesigner', () => {
  let component: IvrDesigner;
  let fixture: ComponentFixture<IvrDesigner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IvrDesigner]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IvrDesigner);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
