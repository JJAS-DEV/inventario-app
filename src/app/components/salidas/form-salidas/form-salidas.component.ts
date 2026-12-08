import { Component, ViewChild } from '@angular/core';
import { BuscadorNombreUsuarioComponent } from '../../buscadores/buscador-nombre-usuario/buscador-nombre-usuario.component';
import { User } from '../../../models/User';
import { UserService } from '../../../services/userServices/user-service.service';
import { Salida } from '../../../models/Salida';
import { Cliente } from '../../../models/Cliente';
import { BuscadorUSerNameClientsComponent } from '../../buscadores/buscar-username-clientes/buscador-user-name-clients/buscador-user-name-clients.component';
import { BuscarByNombreProductoComponent } from '../../buscadores/productos/buscar-by-nombre-producto/buscar-by-nombre-producto.component';
import { FormDetalleSalidaComponent } from './formDetallesSalidas/form-detalle-salida/form-detalle-salida.component';

@Component({
  selector: 'app-form-salidas',


  imports: [BuscadorNombreUsuarioComponent,BuscadorUSerNameClientsComponent, FormDetalleSalidaComponent],
  templateUrl: './form-salidas.component.html',
  styleUrl: './form-salidas.component.css'
})
export class FormSalidasComponent {


  salidad: Salida = new Salida();
  FormSalidas: boolean = true;
  errorCliente:boolean = true;
  errorUsuarioRealizaOrden: boolean = false;

  mostrarFormularioDetalle: boolean = false;

  formularioAgregarProducto: boolean = false;


  constructor(private userservice: UserService) { }



// Función para obtener el que realizo orden;
  obtenerUsuario(user: any): void {

    this.salidad.realizoOrden = user;
    console.log('Usuario seleccionado:', this.salidad.realizoOrden);


  }

  //funcion para obtener el cliente

clienteSeleccionado(cliente: Cliente) {
  this.salidad.cliente = cliente;

  console.log(cliente);
}


clienteError(error: boolean) {
  this.errorCliente = error;
  console.log('Error en cliente:', this.errorCliente);

}
RealizoOrdenError(error: boolean) {
  this.errorUsuarioRealizaOrden = error;
  console.log('Error en usuario que realiza orden:', this.errorUsuarioRealizaOrden);  
}

errorProducto: boolean = false;

productoSeleccionado(producto: any) {
  console.log('Producto seleccionado:', producto);
}



//regresar a datos generales
volverDatosGenerales() {
  this.mostrarFormularioDetalle = false;
  this.FormSalidas = true;
  console.log('Volviendo a datos generales'); 

}
agregarProducto() {


this.formularioAgregarProducto = true;  


} 
}
