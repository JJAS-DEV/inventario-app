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

  if (typeof window !== 'undefined') {
    sessionStorage.setItem('token', token);
  }

}
get token(): string | undefined {

  if (typeof window === 'undefined') {
    return undefined;
  }

  if (this._token !== undefined) {
    return this._token;
  }

  const token = sessionStorage.getItem('token');

  if (token) {
    this._token = token;
  }

  return this._token;
}

  getPayload(token: string) {
    if (token != null) {
      return JSON.parse(atob(token.split(".")[1]));
    }
    return null;
  }

 
 
  logout() {
    
    



  this._token = undefined;

  if (typeof window !== 'undefined') {
    sessionStorage.removeItem('token');
  }
  }





}
