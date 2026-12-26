import { Component } from '@angular/core';
import { SharingDataAuthService } from '../../services/auth/sharindata/sharing-data-auth.service';
import Swal from 'sweetalert2';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-auth',
  imports: [FormsModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent {

  user = {
    username: '',
    password: ''
  };


  constructor(private sharingdata: SharingDataAuthService) {
  }



  
  onSubmit() {
    if (!this.user.username || !this.user.password) {
      Swal.fire(
        'error de validacion',
        'username y password requeridos',
        'error'
      )

    } else {

      this.sharingdata.login({ username: this.user.username, password: this.user.password })

    }

  }





}
