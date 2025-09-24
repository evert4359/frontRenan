import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NopageFountComponent } from './nopage-fount/nopage-fount/nopage-fount.component';
import { LoginComponent } from './auth/login/login.component';
import { PagesComponent } from './pages/pages.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { UsuariosComponent } from './pages/usuarios/usuarios.component';
import { ProductosComponent } from './pages/productos/productos.component';
import Urls from './constants/Urls';
import { ProgramacionComponent } from './pages/programacion/programacion.component';
import { RepartoComponent } from './pages/reparto/reparto.component';
import { DashboarddosComponent } from './pages/dashboarddos/dashboarddos.component';



const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' }, // redirección inicial
  { path: 'login', component: LoginComponent },
  {
    path: '', // layout bajo /app
    component: PagesComponent,
    children: [
      { path: Urls.DASHBOARD, component: DashboardComponent, data: { titulo: 'Dashboard' } },
      { path: Urls.DASHBOARDDOS, component: DashboarddosComponent, data: { titulo: 'Estadistica' } },
      { path: Urls.PROGRAMACION, component: ProgramacionComponent, data: { titulo: 'Programacion' } },
      { path: Urls.REPARTO, component: RepartoComponent, data: { titulo: 'Reparto' } }
    ]
  },
  { path: '**', component: NopageFountComponent }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }


