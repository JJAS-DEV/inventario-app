import { Component, OnInit, ViewChild } from '@angular/core';
import { EntradaDto } from '../../Dto/EntradaDto';
import { SalidaDto } from '../../Dto/salida/salidaDto';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SalidasServicesService } from '../../services/salidas/salidas-services.service';
import { UserService } from '../../services/userServices/user-service.service';
import Swal from 'sweetalert2';
import { PaginacionComponent } from '../paginacion/paginacion.component';
import { FormsModule } from '@angular/forms';
import { DatePipe, DecimalPipe } from '@angular/common';
import { User } from '../../models/User';
import { BuscadorNombreUsuarioComponent } from '../buscadores/buscador-nombre-usuario/buscador-nombre-usuario.component';

@Component({
  selector: 'app-salidas',
  imports: [PaginacionComponent, FormsModule, DatePipe, BuscadorNombreUsuarioComponent,RouterLink,DecimalPipe],
  templateUrl: './salidas.component.html',
  styleUrl: './salidas.component.css'
})
export class SalidasComponent implements OnInit {
  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {
      this.page = Number(params.get('page') ?? 0);
      this.cargarSalidas();
    });

  }

  // -------------------------- filtros---------------------

  salidas: SalidaDto[] = [];
  paginator: any = {};
  size: number = 5;
  page: number = 0;
  total: number = 0;
  url: string = "/salidas/page";

  @ViewChild('realizo')
buscadorOrden!: BuscadorNombreUsuarioComponent;

@ViewChild('despacho')
buscadorDespacho!: BuscadorNombreUsuarioComponent;

  filtro = {
    clienteNombre: '',
    usernameRealizoOrden: '',
    usernameRealizoDespacho: '',
    estado: '',
    fechaInicio: '',
    fechaFin: ''
  };


  constructor(private router: Router, private service: SalidasServicesService, private route: ActivatedRoute
    , private serviceUser: UserService

  ) {

  }


  private cargarSalidas(): void {
    this.service.filtrarSalidas(
      this.filtro.clienteNombre,
      this.filtro.usernameRealizoOrden,
      this.filtro.usernameRealizoDespacho,
      this.filtro.estado,
      this.filtro.fechaInicio,
      this.filtro.fechaFin,
      this.page,
      this.size
    ).subscribe({
      next: (pageable) => {

        console.log("fecha inicio", this.filtro.fechaInicio);
        console.log("realizodespcho= "+this.filtro.usernameRealizoDespacho)

        this.salidas = pageable.content;
        this.paginator = pageable;
        this.total = pageable.totalElements;

        console.log('Respuesta completa:', pageable);

        console.log('JSON:', JSON.stringify(pageable, null, 2));

        console.log('Content:', pageable.content);

      },
      error: (err) => {

        if (err.status === 400) {

          Swal.fire({
            icon: 'warning',
            title: 'Validación',
            text: err.error.message
          });
          this.filtro.fechaInicio = '';
          this.filtro.fechaFin = '';
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Ocurrió un error inesperado'
          });
        }

      }




    });
  }


  actualizarCantidad(e: Event): void {
    const input = e.target as HTMLInputElement;
    let value = input.valueAsNumber;




    if (isNaN(value)) {
      value = 5;
    }

    // Si es negativo, poner 5
    if (value < 0) {
      value = 5;
    }
    // Si es mayor al límite, dejar en 12
    else if (value > this.paginator.page.totalElements) {
      value = this.paginator.page.totalElements;
    }// queda guardado en el estado

    this.size = value;
    this.cargarSalidas();          // conserva la página obtenida de la URL
  }

  mostrarFiltros: boolean = false;
  tipoFecha: String = "FECHA";
  buscar(): void {
    this.page = 0;
    this.cargarSalidas();
  }
  limpiarFiltros(): void {

    
    this.filtro.clienteNombre = '';
    this.filtro.usernameRealizoDespacho = '';
    this.filtro.usernameRealizoOrden = '';



    this.filtro.fechaInicio = '';
    this.filtro.fechaFin = '';

    this.buscadorDespacho.user="";
    this.buscadorOrden.user="";

  this.buscadorOrden.errorPRoducto=false;
  this.buscadorDespacho.errorPRoducto=false;
    this.page = 0;



    this.cargarSalidas();
  }
//buscador
  recibirUsernameRealizoDespacho(usernameRealizoDespacho: any): void {
  console.log('Recibido:-------------', usernameRealizoDespacho);

  this.filtro.usernameRealizoDespacho = usernameRealizoDespacho;

  console.log('Filtro:', this.filtro);


  }

  recibirUserNameRealizoOrden(userNameRealizoOrden:any): void{
      console.log('-----------Recibido:', userNameRealizoOrden);


        this.filtro.usernameRealizoOrden=userNameRealizoOrden;
          console.log('Filtro:', this.filtro);





  }

get tieneFiltrosActivos(): boolean {
  return !!(
    this.filtro.usernameRealizoOrden?.trim() ||
    this.filtro.usernameRealizoDespacho?.trim() ||
    this.filtro.estado?.trim() ||
    this.filtro.fechaInicio ||
    this.filtro.fechaFin
  );
}




}
