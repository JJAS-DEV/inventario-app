import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuscarByNombreProductoComponent } from './buscar-by-nombre-producto.component';

describe('BuscarByNombreProductoComponent', () => {
  let component: BuscarByNombreProductoComponent;
  let fixture: ComponentFixture<BuscarByNombreProductoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuscarByNombreProductoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuscarByNombreProductoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
