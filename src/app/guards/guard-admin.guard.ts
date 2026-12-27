import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth/auth.service';
import { inject } from '@angular/core';
import { SharingDataAuthService } from '../services/auth/sharindata/sharing-data-auth.service';



// Estructura de cada permiso dentro del claim "authorities" del JWT
export const authGuard: CanActivateFn = (route, state): boolean | UrlTree => {

  const authService = inject(SharingDataAuthService);
  const router = inject(Router);

  // Evitar errores con SSR
  if (typeof window === 'undefined') {
    return false;
  }

  // Obtener token
const token = localStorage.getItem('token');

  // Comprobar si existe el token
  if (!token) {
    authService.logOut();

    return router.createUrlTree(['/login'], {
      queryParams: { returnUrl: state.url }
    });
  }

  // Obtener roles desde AuthService
  const roles = authService.getRoles();

  // Comprobar rol administrador
  const isAdmin = roles.includes('ROLE_ADMIN');

  return isAdmin
    ? true
    : router.createUrlTree(['/forbidden']);
};