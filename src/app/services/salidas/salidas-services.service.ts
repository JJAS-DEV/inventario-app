import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Salida } from '../../models/Salida';

@Injectable({
  providedIn: 'root'
})
export class SalidasServicesService {
  private url: string = 'http://localhost:8080/api/salida';


  constructor(private http: HttpClient) { }
  filtrarSalidas(
    clienteNombre?: string,
    usernameRealizoOrden?: string,
    usernameRealizoDespacho?: string,
    estado?: string,
    fechaInicio?: string,
    fechaFin?: string,
    page = 0,
    size = 5
  ): Observable<any> {

    let params = new HttpParams()
      .set('page', page)
      .set('size', size);

    if (clienteNombre?.trim()) {
      params = params.set('cliente', clienteNombre.trim());
    }

    if (usernameRealizoOrden?.trim()) {
      params = params.set(
        'realizoOrden',
        usernameRealizoOrden.trim()
      );
    }

    if (usernameRealizoDespacho?.trim()) {
      params = params.set(
        'realizoDespacho',
        usernameRealizoDespacho.trim()
      );
    }

    if (estado?.trim()) {
      params = params.set('estado', estado.trim());
    }

    if (fechaInicio) {
      params = params.set('fechaInicio', fechaInicio);
    }

    if (fechaFin) {
      params = params.set('fechaFin', fechaFin);
    }

    return this.http.get<any>(
      `${this.url}/filtrar`,
      { params }
    );
  }


  create(salida: Salida): Observable<any> {
    return this.http.post<Salida>(this.url, salida);
  }
  // buscar salida por el id

  buscarById(idSalida: number): Observable<any> {

    return this.http.get<Salida>(this.url + "/" + idSalida)

  }


  //editar Entrada
    updateSalida(idSalida:number,salida:Salida):Observable<any>{
          return this.http.put<Salida>(this.url+"/"+idSalida,salida)
  
    }

}


