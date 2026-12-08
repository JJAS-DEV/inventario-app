import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuscadorUSerNameClientsComponent } from './buscador-user-name-clients.component';

describe('BuscadorUSerNameClientsComponent', () => {
  let component: BuscadorUSerNameClientsComponent;
  let fixture: ComponentFixture<BuscadorUSerNameClientsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuscadorUSerNameClientsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuscadorUSerNameClientsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
