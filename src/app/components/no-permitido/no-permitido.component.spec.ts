import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoPermitidoComponent } from './no-permitido.component';

describe('NoPermitidoComponent', () => {
  let component: NoPermitidoComponent;
  let fixture: ComponentFixture<NoPermitidoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoPermitidoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NoPermitidoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
