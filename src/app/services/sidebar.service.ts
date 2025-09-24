import { Injectable } from '@angular/core';
import Urls from '../constants/Urls';

@Injectable({
  providedIn: 'root'
})
export class SidebarService {

  menu:any[]=[{
    titulo:'Proceso',
    icon:'nav-icon fas fa-tachometer-alt',
    submenu:[
     {titulo:'Dashboard',url:Urls.DASHBOARD},//'usuarios'},
     {titulo:'Estadistica',url:Urls.DASHBOARDDOS},//'usuarios'},
    //  {titulo:'Usuarios',url:Urls.USUARIOS},//'usuarios'},
    //  {titulo:'Productos',url:Urls.PRODUCTOS},//'productos'}
     {titulo:'Programacion',url:Urls.PROGRAMACION},//'productos'}
     {titulo:'Reparto',url:Urls.REPARTO}//'productos'}
  ]
  }];

  constructor() { }

}
