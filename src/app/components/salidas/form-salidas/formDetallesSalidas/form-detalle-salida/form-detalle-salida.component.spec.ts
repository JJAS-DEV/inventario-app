import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormDetalleSalidaComponent } from './form-detalle-salida.component';

describe('FormDetalleSalidaComponent', () => {
  let component: FormDetalleSalidaComponent;
  let fixture: ComponentFixture<FormDetalleSalidaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormDetalleSalidaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormDetalleSalidaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
