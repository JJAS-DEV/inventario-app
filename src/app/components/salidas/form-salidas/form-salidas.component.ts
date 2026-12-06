import { Component, ViewChild } from '@angular/core';
import { BuscadorNombreUsuarioComponent } from '../../buscadores/buscador-nombre-usuario/buscador-nombre-usuario.component';
import { User } from '../../../models/User';
import { UserService } from '../../../services/userServices/user-service.service';

@Component({
  selector: 'app-form-salidas',
  imports: [BuscadorNombreUsuarioComponent],
  templateUrl: './form-salidas.component.html',
  styleUrl: './form-salidas.component.css'
})
export class FormSalidasComponent {
@ViewChild('despacho')
  realizoOrden:User = new User();
  

  FormSalidas: boolean = true;

  
    constructor(private userservice:UserService) { }




  errorUsername: boolean = false;
  obtenerUsuario(user: any):void {

    this.realizoOrden = user;
    console.log('Usuario seleccionado:', this.realizoOrden);

    alert(`Usuario seleccionado: ${this.realizoOrden.name} ${this.realizoOrden.lastname}`);
 
 




  }






}
