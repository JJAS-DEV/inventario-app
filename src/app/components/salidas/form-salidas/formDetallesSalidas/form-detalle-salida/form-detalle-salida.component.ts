import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { DetalleSalida } from '../../../../../models/DetalleSalida';
import { BuscarByNombreProductoComponent } from '../../../../buscadores/productos/buscar-by-nombre-producto/buscar-by-nombre-producto.component';
import { FormsModule } from '@angular/forms';
import { Cliente } from '../../../../../models/Cliente';
import { User } from '../../../../../models/User';
import { Producto } from '../../../../../models/Producto';

@Component({
  selector: 'app-form-detalle-salida',
  imports: [BuscarByNombreProductoComponent, FormsModule, BuscarByNombreProductoComponent],
  templateUrl: './form-detalle-salida.component.html',
  styleUrl: './form-detalle-salida.component.css'
})
export class FormDetalleSalidaComponent implements OnInit {
  @Output()
  detalleSalida = new EventEmitter<DetalleSalida>();

  detalleSalidaData: DetalleSalida = new DetalleSalida();
  




  ngOnInit() {



  }
  constructor() { }


limpiarBuscador:boolean=false;
  agregarDetalle() {


    this.detalleSalida.emit(this.detalleSalidaData);
    
    this.limpiarBuscador = !this.limpiarBuscador;

    

    this.detalleSalidaData = new DetalleSalida();
 





  }



}
