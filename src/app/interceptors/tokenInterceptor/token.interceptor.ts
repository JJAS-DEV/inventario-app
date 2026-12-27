import { HTTP_INTERCEPTORS, HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { AuthService } from '../../services/auth/auth.service';
import { inject, Injectable } from '@angular/core';
import { catchError, concatMap, Observable, switchMap, throwError } from 'rxjs';
import { JwtDto } from '../../Dto/token/JwtDto';
import { SharingDataAuthService } from '../../services/auth/sharindata/sharing-data-auth.service';
import { sourceMapsEnabled } from 'process';





const AUTHORIZATION = 'Authorization';

@Injectable({
  providedIn: 'root'
})
export class tokenInterceptor implements HttpInterceptor {

  constructor(
    private sharingDataAuthService: SharingDataAuthService,
    private authService: AuthService
  ) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {

    // Evitar errores con SSR
    if (typeof window === 'undefined') {
      return next.handle(req);
    }

    // No agregar JWT al login ni al refresh
    const esLogin = req.url.includes('/login');
    const esRefresh = req.url.includes('/api/auth/refresh');

    if (esLogin || esRefresh) {
      return next.handle(req);
    }

    // Comprobar si el usuario está autenticado
    if (!this.sharingDataAuthService.isLogged()) {
      return next.handle(req);
    }

    // Obtener JWT desde localStorage
    const token = this.sharingDataAuthService.getToken();

    if (!token) {
      return next.handle(req);
    }

    // Agregar JWT a la petición
    let intReq = this.addToken(req, token);

    return next.handle(intReq).pipe(

      catchError((err: HttpErrorResponse) => {

        // Mostrar información del error
        console.error('Error HTTP:', err.status);
        console.log('URL:', err.url);
        console.log('Respuesta:', err.error);

        // Si el JWT expiró, intentar renovarlo
        if (err.status === 401) {

          const dto = new JwtDto(token);

          console.log('Intentando renovar JWT...');
            console.log(dto.token);

          return this.authService.refresh(dto).pipe(

            concatMap((data: JwtDto) => {


              console.log('Token renovado correctamente.');

              // Guardar nuevo JWT
              this.sharingDataAuthService.setToken(data.token);

              // Reintentar petición original
              intReq = this.addToken(req, data.token);

              return next.handle(intReq);
            }),

            catchError(refreshError => {

              console.error('Error al renovar JWT:', refreshError);

              this.sharingDataAuthService.logOut();

              return throwError(() => refreshError);
            })
          );
        }

        // Propagar los demás errores sin cerrar sesión
        return throwError(() => err);
      })
    );
  }

  // Agregar JWT al encabezado Authorization
  private addToken(
    req: HttpRequest<any>,
    token: string
  ): HttpRequest<any> {

    return req.clone({
      headers: req.headers.set(
        AUTHORIZATION,
        'Bearer ' + token
      )
    });
  }
}