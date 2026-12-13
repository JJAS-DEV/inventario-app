import { ChangeDetectorRef, Component, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { Producto } from '../../../../models/Producto';
import { ProductoService } from '../../../../services/producto/producto.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-buscar-by-nombre-producto',
  imports: [FormsModule],
  templateUrl: './buscar-by-nombre-producto.component.html',
  styleUrl: './buscar-by-nombre-producto.component.css'
})
export class BuscarByNombreProductoComponent implements OnChanges  {

  producto: string = '';



  @Output()
  productoSeleccionado = new EventEmitter<string>();

  @Output()
  productoCompletoSeleccionado = new EventEmitter<Producto>();

  @Output()
  errorProductoChange = new EventEmitter<boolean>();
    private cdr = inject(ChangeDetectorRef);


    @Input()
limpiarBuscador = false;


  constructor(private productoService: ProductoService) {}
  ngOnChanges(changes: SimpleChanges): void {
if (changes['limpiarBuscador']) {
    this.limpiar();
  }

  }

  opcionesNombresProductos: string[] = [];
  mostrarOpcionesNombresProductos = false;
  errorProducto = false;

  buscarProductoPorNombre(texto: string) {

    this.productoService.findListNamesProductos(texto).subscribe({

      next: (response: string[]) => {

        this.opcionesNombresProductos = response;
        this.errorProducto = false;

        this.productoSeleccionado.emit(texto);
        this.errorProductoChange.emit(false);

        if (this.opcionesNombresProductos.length > 0) {
          this.mostrarOpcionesNombresProductos = true;
        }

      },

      error: (error) => {

        console.error('Error al buscar producto:', error);

        this.opcionesNombresProductos = [];
        this.errorProducto = true;
        this.errorProductoChange.emit(true);

      }

    });

  }

  ocultarOpcionesProducto() {

    setTimeout(() => {

      this.buscarProductoCompletoPorNombre(this.producto);

      this.mostrarOpcionesNombresProductos = false;
      this.opcionesNombresProductos = [];

    }, 150);

  }

  seleccionarOpcion(opcion: string): void {

    this.producto = opcion;

    this.buscarProductoCompletoPorNombre(opcion);

    this.productoSeleccionado.emit(opcion);

    this.opcionesNombresProductos = [];

  }

  buscarProductoCompletoPorNombre(nombreProducto: string) {

    this.productoService.findProductoByNombre(nombreProducto).subscribe({

      next: (producto: Producto) => {

        this.productoCompletoSeleccionado.emit(producto);

        this.errorProducto = false;
        this.errorProductoChange.emit(false);

      },

      error: (error) => {

        console.error('Error al buscar producto:', error);

        this.errorProducto = true;
        this.errorProductoChange.emit(true);

      }

    });

  }

limpiar(): void {
  console.log('ENTRÓ A LIMPIAR');

  this.producto = '';
  this.opcionesNombresProductos = [];
  this.mostrarOpcionesNombresProductos = false;
}

}
