import { Component, Output,EventEmitter } from '@angular/core';
import { Cliente } from '../../../../models/Cliente';
import { ClientesService } from '../../../../services/clientes/clientes.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-buscador-user-name-clients',
  imports: [FormsModule],
  templateUrl: './buscador-user-name-clients.component.html',
  styleUrl: './buscador-user-name-clients.component.css'
})
export class BuscadorUSerNameClientsComponent {

  cliente: string = "";
  @Output()
  clienteSeleccionado = new EventEmitter<string>();

  @Output()
  clienteCompletoSeleccionado = new EventEmitter<Cliente>();

  constructor(private clienteService: ClientesService) {}

  opcionesNombresClientes: any[] = [];
  mostrarOpcionesNombresClientes = false;
  @Output()
errorClienteChange = new EventEmitter<boolean>();

  errorCliente: boolean = false;

  buscarClientePorNombre(texto: string) {

    console.log('Texto escrito:', texto);

    this.clienteService.findUsernamesOfCLient(texto).subscribe({
      next: (response:String[]) => {

        this.opcionesNombresClientes = response;
        this.errorCliente = false;
        this.clienteSeleccionado.emit(texto)
       this.errorClienteChange.emit(false);

        console.log('Opciones de cliente:', this.opcionesNombresClientes);

        if (this.opcionesNombresClientes.length > 0) {
          this.mostrarOpcionesNombresClientes = true;
        }

      },
      error: (error) => {
        console.error('Error al buscar cliente:', error);
        this.opcionesNombresClientes = [];
        this.errorCliente = true;
        this.errorClienteChange.emit(true);
      }
    });

  }

  ocultarOpcionesCliente() {

    setTimeout(() => {

      this.buscarClienteCompletoPorNombre(this.cliente);

      this.mostrarOpcionesNombresClientes = false;
      this.opcionesNombresClientes = [];

    }, 150);

  }

  seleccionarOpcion(opcion: string): void {

    this.cliente = opcion;

    this.buscarClienteCompletoPorNombre(opcion);

    this.clienteSeleccionado.emit(opcion);

    this.opcionesNombresClientes = [];

  }

  buscarClienteCompletoPorNombre(nombreCliente: string) {

    this.clienteService.findClienteByUsername(nombreCliente).subscribe({
      next: (cliente: Cliente) => {

        this.clienteCompletoSeleccionado.emit(cliente);

        this.errorCliente = false;
        this.errorClienteChange.emit(false);

      },
      error: (error) => {

        console.error('Error al buscar cliente:', error);

        this.errorCliente = true;
        this.errorClienteChange.emit(true);

      }
    });

  }

}
