import { Routes } from "@angular/router";
import { SalidasComponent } from "../components/salidas/salidas.component";
import { FormSalidasComponent } from "../components/salidas/form-salidas/form-salidas.component";


export const routersSalias: Routes = [
    {

        path: 'salidas/page/:page/size/:size',
        component: SalidasComponent

    },
    {
        path: 'salidas/form',
        component: FormSalidasComponent
    },
    {
        path: 'salidas/edit/:id',
        component: FormSalidasComponent

    }
]




