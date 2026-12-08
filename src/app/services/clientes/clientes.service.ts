import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../../models/User';
import { Cliente } from '../../models/Cliente';

@Injectable({
  providedIn: 'root'
})
export class ClientesService {

  private apiUrl: string = "http://localhost:8080/api/clientes";

  constructor(private http: HttpClient) { }

  findClienteByUsername(username: string): Observable<Cliente> {
  return this.http.get<Cliente>(
    this.apiUrl + "/buscarClientePorUsername?username=" + username
  );


}
 findUsernamesOfCLient(username: string): Observable<String[]> {
  return this.http.get<string[]>(
    this.apiUrl + "/buscarusernameClientes?username=" + username
  );
}
}
