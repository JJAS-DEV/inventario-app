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
  @Output()
  userSeleccionado2 = new EventEmitter<User>();
  @Output()
errorClienteChange = new EventEmitter<boolean>();

  constructor(private userService: UserService) {

  }
  ngOnChanges(changes: SimpleChanges): void {

  }


  opcionesNombresUsers: any[] = [];
  mostrarOpcionesNombresUsers = false;
  errorPRoducto: boolean = false;

  BuscarUserByName(texto: string) {

    console.log('Texto escrito:', texto);

    this.userService.findByNameUser(texto).subscribe({
      next: (response: String[]) => {
        // Si el backend devuelve directamente una lista de usernames
        this.opcionesNombresUsers = response;
        this.errorPRoducto = false;
        this.errorClienteChange.emit(false);

            this.userSeleccionado.emit(texto);



        console.log('Opciones de username:', this.opcionesNombresUsers);

        if (this.opcionesNombresUsers.length > 0) {
          this.mostrarOpcionesNombresUsers = true;
        }
      },
      error: (error) => {
        console.error('Error al buscar categoria:', error);
        this.opcionesNombresUsers = []; // Limpia opciones en caso de error
        this.errorPRoducto = true;
        this.errorClienteChange.emit(true);
      }
    });


  }

  ocultarOpcionesCategoria() {
    setTimeout(() => {

      this.buscandousername(this.user);

      this.mostrarOpcionesNombresUsers = false;
      this.opcionesNombresUsers = [];



    }, 150);

  }

  seleccionarProducto(opcion: string): void {
    this.user = opcion;

    this.buscandousername(opcion);


    this.userSeleccionado.emit(opcion);

    this.opcionesNombresUsers = [];





  }

  buscandousername(usenae: string) {
    this.userService.findByNameUsers(usenae).subscribe({
      next: (user: User) => {
        this.userSeleccionado2.emit(user);
        this.errorPRoducto = false;
        this.errorClienteChange.emit(false);
      },
      error: (error) => {
        console.error('Error al buscar user:', error);
        this.errorPRoducto = true;
        this.errorClienteChange.emit(true);
        // Manejo del error si es necesario
      }
    });

  }
}