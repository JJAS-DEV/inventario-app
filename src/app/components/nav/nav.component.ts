import { Component, Input } from '@angular/core';
import { User } from '../../models/User';
import { Router, RouterLink } from '@angular/router';
import { SharingDataAuthService } from '../../services/auth/sharindata/sharing-data-auth.service';

@Component({
  selector: 'app-nav',
  imports: [RouterLink],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css'
})
export class NavComponent {
  isLoggedIn: boolean = false;


  userLogeado: User=new User();


  

  constructor(private router: Router, private authSharingData: SharingDataAuthService) {

  this.authSharingData.logeado.subscribe(status => {
    this.isLoggedIn = status.isAuth;
  });

  this.authSharingData.usuarioLogeado.subscribe(userLog => {
    this.userLogeado = userLog;
  });

  // Después recuperar la sesión
  if (typeof window !== 'undefined') {

    const token = sessionStorage.getItem('token');

    if (token) {
      console.log("entroo aqui al component");
      this.authSharingData.recuperarSesion();
    }

  }



 
  }


  

  logout() {
    this.authSharingData.logout();


  }



}
