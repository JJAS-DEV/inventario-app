import { Routes } from '@angular/router';
import { UserComponent } from './components/user/user.component';
import { InicioComponent } from './components/inicio/inicio.component';
import { routersUSers } from './Routers/app.routes.users';
import { routersProveedor } from './Routers/app.routes.proveedor';
import { EntradasComponent } from './components/entradas/entradas.component';
import { routersEntradas } from './Routers/app.routes.entradas';
import { routersSalias } from './Routers/app.routes.salidas';
import { routersLogin } from './Routers/app.routes.login';
import { routersNoPermitodos } from './Routers/app.routes.nopermitido';
import { authGuard } from './guards/guard-admin.guard';

const proteger = (list: Routes): Routes =>
      //para mantener si las rutas ya traen sus guards

  list.map((r) => ({
    ...r,
    canActivate: Array.from(new Set([authGuard ,...(r.canActivate ?? [])])),
  }));
export const routes: Routes = [

        ...routersUSers,
        ...routersEntradas,
        ...proteger(routersProveedor),
        ...routersSalias,
        ...routersLogin,
        ...routersNoPermitodos,
              { path: '', component: InicioComponent, pathMatch: 'full' },


    
];
