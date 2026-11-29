import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuscadorNombreUsuarioComponent } from './buscador-nombre-usuario.component';

describe('BuscadorNombreUsuarioComponent', () => {
  let component: BuscadorNombreUsuarioComponent;
  let fixture: ComponentFixture<BuscadorNombreUsuarioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuscadorNombreUsuarioComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuscadorNombreUsuarioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
