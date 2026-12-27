import { EventEmitter, Injectable, signal } from '@angular/core';
import { AuthService } from '../auth.service';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { response } from 'express';
import { User } from '../../../models/User';
import { UserService } from '../../userServices/user-service.service';
import { error } from 'console';
const TOKEN_KEY = 'token';

@Injectable({
  providedIn: 'root'
})

export class SharingDataAuthService {
authState = signal<boolean>(this.isLogged());


  constructor(private router: Router, private authService: AuthService, private userService: UserService) { }

    login({ username, password }: any) {
    this.authService.LoginUser({ username, password }).subscribe({
        next: response => {
          console.log (response)
      // Guardar JWT
      this.setToken(response.token);
      this.router.navigate(['/']);



      // Redirigir al usuario

    },

    error: error => {

      if (error.status === 401) {

        Swal.fire({
          title: 'Error en el login',
          html: `${error.error.messege}<br><br>${error.error.error}`,
          icon: 'error'
        });

      } else {
        console.error(error);
      }
    }
  });
  }



    public setToken(token: string): void {
    window.localStorage.setItem(TOKEN_KEY, token);
      this.authState.set(true);
  }

 public getToken(): string | undefined {

  if (typeof window === 'undefined') {
    return undefined;
  }

  return localStorage.getItem('token') ?? undefined;
}

  public isLogged(): boolean {
    if (this.getToken()) {
      return true;
    }
    return false;
  }

   public getUserName(): string {

  if (!this.isLogged()) {
    return '';
  }

  const token = this.getToken();

  if (!token) {
    return '';
  }

  const payload = token.split('.')[1];
  const payloadDecoded = atob(payload);
  const values = JSON.parse(payloadDecoded);
  const username = values.sub;

  return username;
}
public getRoles(): string[] {

  if (!this.isLogged()) {
    return [];
  }

  const token = this.getToken();

  if (!token) {
    return [];
  }

  const payload = token.split('.')[1];
  const payloadDecoded = atob(payload);
  const values = JSON.parse(payloadDecoded);

  const authorities = JSON.parse(values.authorities);

  return authorities.map((role: any) => role.authority);
}


 public logOut(): void {
   if (typeof window !== 'undefined') {
    localStorage.removeItem('token');
  }

  this.authState.set(false);

  this.router.navigate(['/login']);
}
}


