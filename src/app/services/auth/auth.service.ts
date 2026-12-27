import { HttpClient } from '@angular/common/http';
import {  Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { JwtDto } from '../../Dto/token/JwtDto';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private url: string = "http://localhost:8080/api/auth/login"

  private urlrefresh:string="http://localhost:8080/api/auth/refresh"
 


  private _token: string | undefined;

  constructor(private http: HttpClient) { }


 LoginUser({ username, password }: any): Observable<any> {
    return this.http.post<any>(this.url, { username, password })

  };
refresh(dto: JwtDto): Observable<JwtDto> {
  return this.http.post<JwtDto>(
    `${this.urlrefresh}`,
    dto
  );
}
  






}
