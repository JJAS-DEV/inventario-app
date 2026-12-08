import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { DetalleSalida } from '../../../../../models/DetalleSalida';
import { BuscarByNombreProductoComponent } from '../../../../buscadores/productos/buscar-by-nombre-producto/buscar-by-nombre-producto.component';
import { FormsModule } from '@angular/forms';
import { Cliente } from '../../../../../models/Cliente';
import { User } from '../../../../../models/User';

@Component({
  selector: 'app-form-detalle-salida',
  imports: [BuscarByNombreProductoComponent, FormsModule,BuscarByNombreProductoComponent],
  templateUrl: './form-detalle-salida.component.html',
  styleUrl: './form-detalle-salida.component.css'
})
export class FormDetalleSalidaComponent  implements OnInit {
  @Output()

  detalleSalida = new EventEmitter<DetalleSalida>();

  detalleSalidaData: DetalleSalida = new DetalleSalida();
  




  ngOnInit() {

    this.detalleSalidaData.cantidad = 1;

  
  }
  constructor() { }



  agregarDetalle(){

  }



}
