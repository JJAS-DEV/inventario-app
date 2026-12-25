import { EventEmitter, Injectable } from '@angular/core';
import { AuthService } from '../auth.service';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { response } from 'express';
import { User } from '../../../models/User';
import { UserService } from '../../userServices/user-service.service';
import { error } from 'console';

@Injectable({
  providedIn: 'root'
})
export class SharingDataAuthService {
  private _usuarioLogeado = new EventEmitter();

  private _logeado = new EventEmitter();

  constructor(private router: Router, private authService: AuthService, private userService: UserService) { }


  get usuarioLogeado(): EventEmitter<User> {
    return this._usuarioLogeado;
  }
  get logeado(): EventEmitter<{ user: any, isAuth: boolean }> {

    return this._logeado;
  }




  login({ username, password }: any) {
    this.authService.LoginUser({ username, password }).subscribe({
      next: Response => {
        const token = Response.TOKEN;
        console.log(token);

        const payload = this.authService.getPayload(token);
        const user = { username: Response.username };
        const login = {
          user,
          isAuth: true,
        }
        this.authService.token = token;
        this.authService.user = login;
        this.router.navigate(['login'])
        console.log(payload);

        this.userService.findByNameUsers(Response.username).subscribe({
          next:users=>{
            console.log("paso por aqui "+ users.password)
            this.usuarioLogeado.emit(users);
          },
          error:error=>{
            Swal.fire({
            title: 'Error en el login',
            html: `error al buscar el username`,
            icon: 'error'
          });

          }

        })

        this.logeado.emit(login);



        alert(Response.username)

        this.usuarioLogeado.subscribe(user=>{
              console.log(user.roles);

          

        })


      },
      error: error => {
        if (error.status == 401) {
          console.log(error.error)
          Swal.fire({
            title: 'Error en el login',
            html: `${error.error.messege}<br><br>${error.error.error}`,
            icon: 'error'
          });
        } else {
          throw error;
        }

      }

    })
  }



}
