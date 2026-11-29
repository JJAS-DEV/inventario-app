import { Routes } from "@angular/router";
import { SalidasComponent } from "../components/salidas/salidas.component";


export const routersSalias: Routes = [
    {

        path: 'salidas/page/:page/size/:size',
        component: SalidasComponent

    }
]




