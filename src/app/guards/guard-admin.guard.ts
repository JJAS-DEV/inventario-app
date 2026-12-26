import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth/auth.service';
import { inject } from '@angular/core';



// Estructura de cada permiso dentro del claim "authorities" del JWT
interface Authority {
  authority?: string;
}

// Estructura mínima esperada en el payload decodificado del token
interface TokenPayload {
  exp?: number; // Fecha de expiración en segundos (Unix timestamp)
  authorities?: string | Authority[]; // Puede venir como JSON string escapado o ya como array
}

export const authGuard: CanActivateFn = (route, state): boolean | UrlTree => {
  // Se inyectan dependencias en el contexto de Angular antes de cualquier retorno anticipado
  const authService = inject(AuthService);
  const router = inject(Router);

  // Evitar errores con SSR: en el servidor no existe window ni sessionStorage
  if (typeof window === 'undefined') {
    return false;
  }

  // Leer el JWT guardado en sessionStorage bajo la clave "token"
  const token = sessionStorage.getItem('token');

  // Si no hay token o el servicio indica que no está autenticado, cerrar sesión y mandar a /login
  if (!token ) {
    authService.logout();
    return router.createUrlTree(['/login'], {
      queryParams: { returnUrl: state.url }, // Guarda la ruta intentada para volver tras iniciar sesión
    });
  }

  // Decodificar el payload una sola vez para reutilizarlo en expiración y roles
  const payload = authService.getPayload(token) as TokenPayload | null;

  // Si el payload no existe o el token ya expiró, limpiar sesión y redirigir a /login
  if (!payload || isExpired(payload.exp)) {
    authService.logout();
    return router.createUrlTree(['/login']);
  }

  // Convertir authorities (string JSON -> array) y comprobar si tiene el rol de administrador
  const authorities = parseAuthorities(payload.authorities);
  const isAdmin = authorities.some((item) => item.authority === 'ROLE_ADMIN');

  // Permitir el acceso si es admin; de lo contrario, redirigir a /forbidden
  return isAdmin ? true : router.createUrlTree(['/forbidden']);
};

// Convierte "authorities" a un arreglo seguro, soportando tanto string JSON como array directo
const parseAuthorities = (rawAuthorities: TokenPayload['authorities']): Authority[] => {
  // Si ya viene como arreglo, devolverlo tal cual
  if (Array.isArray(rawAuthorities)) {
    return rawAuthorities;
  }

  // Si no es string (por ejemplo undefined o null), devolver arreglo vacío
  if (typeof rawAuthorities !== 'string') {
    return [];
  }

  try {
    // Parsear el string JSON (ej. '[{"authority":"ROLE_ADMIN"}]')
    const parsed = JSON.parse(rawAuthorities);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    // Si el JSON está malformado, evitar que reviente el guard
    return [];
  }
};

// Verifica si el timestamp "exp" (en segundos) ya venció respecto a la hora actual
const isExpired = (exp?: number): boolean => {
  if (!exp) {
    return true;
  }

  const nowInSeconds = Math.floor(Date.now() / 1000);
  return nowInSeconds >= exp;
};