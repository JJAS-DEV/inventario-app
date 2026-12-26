import { HttpClient } from '@angular/common/http';
import {  Injectable } from '@angular/core';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private url: string = "http://localhost:8080/login"


  private _token: string | undefined;

  constructor(private http: HttpClient) { }


 LoginUser({ username, password }: any): Observable<any> {
    return this.http.post<any>(this.url, { username, password })

  };

  
  set token(token: string) {
    this._token = token;
    sessionStorage.setItem('token', token);

  }
  get token() {
    if (this._token != undefined) {
      return this._token
    } else if (sessionStorage.getItem('token') != null) {
      this._token = sessionStorage.getItem('token') || '';
      return this._token;

    }
    return this._token!;
  }

  getPayload(token: string) {
    if (token != null) {
      return JSON.parse(atob(token.split(".")[1]));
    }
    return null;
  }

 
 
  logout() {
    
    



    sessionStorage.removeItem('token');
  }





}
