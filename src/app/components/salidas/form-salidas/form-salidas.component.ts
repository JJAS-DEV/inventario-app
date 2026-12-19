import { Component, OnInit, ViewChild } from '@angular/core';
import { BuscadorNombreUsuarioComponent } from '../../buscadores/buscador-nombre-usuario/buscador-nombre-usuario.component';
import { User } from '../../../models/User';
import { UserService } from '../../../services/userServices/user-service.service';
import { Salida } from '../../../models/Salida';
import { Cliente } from '../../../models/Cliente';
import { BuscadorUSerNameClientsComponent } from '../../buscadores/buscar-username-clientes/buscador-user-name-clients/buscador-user-name-clients.component';
import { BuscarByNombreProductoComponent } from '../../buscadores/productos/buscar-by-nombre-producto/buscar-by-nombre-producto.component';
import { FormDetalleSalidaComponent } from './formDetallesSalidas/form-detalle-salida/form-detalle-salida.component';
import { DetalleSalida } from '../../../models/DetalleSalida';
import Swal from 'sweetalert2';
import { DecimalPipe } from '@angular/common';
import { SalidasServicesService } from '../../../services/salidas/salidas-services.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-form-salidas',


  imports: [BuscadorNombreUsuarioComponent, BuscadorUSerNameClientsComponent, FormDetalleSalidaComponent, DecimalPipe],
  templateUrl: './form-salidas.component.html',
  styleUrl: './form-salidas.component.css'
})
export class FormSalidasComponent implements OnInit {


  salidad: Salida = new Salida();
  FormSalidas: boolean = true;
  errorCliente: boolean = true;
  errorUsuarioRealizaOrden: boolean = false;

  mostrarFormularioDetalle: boolean = false;

  formularioAgregarProducto: boolean = false;


  constructor(
    private userservice: UserService, 
    private salidaService: SalidasServicesService, 
    private router: Router,
    private param: ActivatedRoute

  ) {



  }
  ngOnInit(): void {
    this.param.paramMap.subscribe(params => {
      const id: number = +(params.get('id') || '0');

      if (id !== undefined && id > 0) {

        this.FormSalidas=false;
        this.mostrarFormularioDetalle=true;
        this.salidaService.buscarById(id).subscribe({
          next: (salida) => {
            this.salidad = salida;
          },
          error: err => {
            console.error('ocurrio un error');
            console.error(err);
          }

        });
        // this.SharingData.findUserByIdEventEmitter.emit(id); 
      }
    }
    )


  }


  recibirDetalleSalida(detalleSalida: DetalleSalida) {


    const detalleExistente = this.salidad.detalles.find(
      detalle => detalle.producto.idProducto === detalleSalida.producto.idProducto
    );

    if (detalleExistente) {

      const cantidadTotal = detalleExistente.cantidad + detalleSalida.cantidad;

      if (cantidadTotal > detalleExistente.producto.stock) {
        Swal.fire({
          icon: 'warning',
          title: 'Stock insuficiente',
          text: `No puede agregar más unidades. Stock disponible: ${detalleExistente.producto.stock}`
        });
        return;
      }

      detalleExistente.cantidad = cantidadTotal;
      detalleExistente.subtotal = detalleExistente.cantidad * detalleExistente.producto.precioVenta;

    } else {

      this.salidad.detalles.push({
        ...detalleSalida,
        subtotal: detalleSalida.cantidad * detalleSalida.producto.precioVenta,
        producto: {
          ...detalleSalida.producto
        }
      });

    }

  }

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

  //----------------------------------editar detalles salidas----------------------


  mostrarEditarModal: boolean = false;

  indice_editar: number = -1;


  editarDetalle(index: number) {

    this.mostrarEditarModal = true;
    this.indice_editar = index;

  }

  guardarEdicion(cantidad: string): void {

    this.salidad.detalles[this.indice_editar].cantidad = +cantidad;
    this.mostrarEditarModal = false;

  }


  //////----------------------------------------- total de los detalles -----------------------------------------
  getTotalSalida(): number {
    return this.salidad.detalles.reduce(
      (total, detalle) => total + (detalle.subtotal ?? 0),
      0
    );
  }


  //------------------------------------------boton guardar salidad




  guardarSalida() {
    console.log("entrada creada")
    console.log(this.salidad)

    this.salidad.realizoOrden = {
      ...this.salidad.realizoOrden,
      roles: []
    };
    console.log(JSON.stringify(this.salidad, null, 2));
    this.salidaService.create(this.salidad).subscribe({

      next: (response) => {


        Swal.fire({
          icon: 'success',
          title: 'Entrada registrada',
          text: 'La entrada se registró correctamente.'
        });

        this.router.navigate(['/entradad/page/0/size/5']);


      },
      error: (err) => {

        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: err.error?.message || 'No fue posible registrar la entrada.'
        });

      }
    })



  }


  /////////---------------------------------boton de editar salidad


   editarSalida() {
  
      console.log("editar entrada")



       this.salidad.realizoOrden = {
      ...this.salidad.realizoOrden,
      roles: []
    };

    this.salidad.cliente={
      ... this.salidad.cliente,
      roles: []



    }

 


      console.log(this.salidad)
      console.log(JSON.stringify(this.salidad, null, 2));

      this.salidaService.updateSalida(this.salidad.idSalidad!, this.salidad).subscribe({
  
        next: (response) => {
  
  
          Swal.fire({
            icon: 'success',
            title: 'Entrada edito correctamente',
            text: 'La entrada se edito correctamente.'
          });
     
          this.router.navigate(['/salidas/page/0/size/5']);
  
  
        },
        error: (err) => {
  
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: err.error?.message || 'No fue posible registrar la entrada.'
          });
  
        }
      })
  
  
  
    }
  


}
