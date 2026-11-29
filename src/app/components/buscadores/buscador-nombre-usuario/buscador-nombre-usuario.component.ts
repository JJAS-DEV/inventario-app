import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { User } from '../../../models/User';
import { UserService } from '../../../services/userServices/user-service.service';
import { Categoria } from '../../../models/Categoria';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-buscador-nombre-usuario',
  imports: [FormsModule],
  templateUrl: './buscador-nombre-usuario.component.html',
  styleUrl: './buscador-nombre-usuario.component.css'
})
export class BuscadorNombreUsuarioComponent implements OnChanges {
  user: string = "";

  @Output()
  userSeleccionado = new EventEmitter<string>();

  constructor(private userService: UserService) {

  }
  ngOnChanges(changes: SimpleChanges): void {

  }


  opcionesNombresUsers: any[] = [];
  mostrarOpcionesNombresUsers = false;
  errorPRoducto: boolean = false;

  BuscarUserByName(texto: string) {

    console.log('Texto escrito:', texto);

    this.userService.findByName(texto).subscribe({
      next: (response: string[]) => {
        // Si el backend devuelve directamente una lista de usernames
        this.opcionesNombresUsers = response;
        this.errorPRoducto = false;

        console.log('Opciones de username:', this.opcionesNombresUsers);
      },
      error: (error) => {
        console.error('Error al buscar categoria:', error);
        this.opcionesNombresUsers = []; // Limpia opciones en caso de error
        this.errorPRoducto = true;
      }
    });


  }

  ocultarOpcionesCategoria() {
    setTimeout(() => {

      this.BuscarUserByName(this.user
      )
      this.mostrarOpcionesNombresUsers = false;


    }, 150);

  }

  seleccionarProducto(opcion: string): void {
    this.user = opcion;



    this.userSeleccionado.emit(opcion);


    this.opcionesNombresUsers = [];



  }



}
